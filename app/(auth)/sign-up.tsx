import { useAuth, useSignUp } from "@clerk/expo";
import { Link, useRouter } from "expo-router";

import React, { useState } from "react";
import {
    ActivityIndicator,
    Image,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function SignUp() {
  const { signUp, errors, fetchStatus } = useSignUp();
  const { isSignedIn } = useAuth();

  const router = useRouter();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");

  const isLoading = fetchStatus === "fetching";

  if (signUp.status === "complete" && isSignedIn) {
    return null;
  }

  const oneSignUpPress = async () => {
    const { error } = await signUp.password({
      emailAddress: email,
      password: password,
      firstName: firstName,
      lastName: lastName,
    });
    if (error) {
      alert(error.message);
      return;
    }
    if (!error) await signUp.verifications.sendEmailCode();
  };
  const onVerifyPress = async () => {
    await signUp.verifications.verifyEmailCode({ code });

    if (signUp.status === "complete") {
      await signUp.finalize({
        navigate: ({ decorateUrl }) => {
          const url = decorateUrl("/");
          router.replace(url as any);
        },
      });
    }
  };

  // Show verification screen if email needs verification
  if (
    signUp.status === "missing_requirements" &&
    signUp.unverifiedFields.includes("email_address") &&
    signUp.missingFields.length === 0
  ) {
    return (
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        className="bg-white"
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-1 justify-center px-6 py-12">
          <Text className="text-3xl text-gray-800 font-bold mb-2">
            Verify your Account
          </Text>
          <Text className="text-gray-500 mb-8">We sent a code to {email}</Text>
          <View className="mb-4">
            <TextInput
              className="w-full border border-gray-300 rounded-xl px-4 py-3"
              placeholder="Enter the code"
              placeholderTextColor={"#9CA3AF"}
              keyboardType="number-pad"
              value={code}
              onChangeText={setCode}
            />
            {errors.fields.code && (
              <Text className="text-red-500 mt-2">
                {errors.fields.code.message}
              </Text>
            )}
          </View>
          <TouchableOpacity
            onPress={onVerifyPress}
            disabled={isLoading}
            className="bg-blue-500 rounded-xl py-3 mb-3"
          >
            {isLoading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text className="text-white text-center font-bold">Verify</Text>
            )}
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => signUp.verifications.sendEmailCode()}
          >
            <Text className="text-blue-600 text-center">I need a new code</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={{ flexGrow: 1 }}
      className="bg-white"
      keyboardShouldPersistTaps="handled"
    >
      <View className="flex-1 justify-center px-6 py-12">
        <Image
          source={require("../../assets/images/kribb.png")}
          className="w-32 h-16 mb-8"
          resizeMode="center"
        />
        <Text className="text-3xl text-gray-800 font-bold mb-2">
          Create account
        </Text>
        <Text className="text-gray-500 mb-8">Find your dream home today</Text>
        <View className="flex-row gap-3 mb-4">
          <TextInput
            className="flex-1 border border-gray-300 rounded-xl px-4 py-3"
            placeholder="First Name"
            placeholderTextColor={"#9CA3AF"}
            autoCapitalize="words"
            value={firstName}
            onChangeText={setFirstName}
          />
          <TextInput
            className="flex-1 border border-gray-300 rounded-xl px-4 py-3"
            placeholder="Last Name"
            placeholderTextColor={"#9CA3AF"}
            autoCapitalize="words"
            value={lastName}
            onChangeText={setLastName}
          />
        </View>
        <View className="mb-4">
          <TextInput
            className="w-full border border-gray-300 rounded-xl px-4 py-3"
            placeholder="Email"
            placeholderTextColor={"#9CA3AF"}
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
          {errors.fields.emailAddress && (
            <Text className="text-red-500 mt-2">
              {errors.fields.emailAddress.message}
            </Text>
          )}
          <TextInput
            className="w-full border border-gray-300 rounded-xl px-4 py-3 my-3"
            placeholder="Password"
            placeholderTextColor={"#9CA3AF"}
            autoCapitalize="none"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
          {errors.fields.password && (
            <Text className="text-red-500 mt-2">
              {errors.fields.password.message}
            </Text>
          )}
          <TouchableOpacity
            onPress={oneSignUpPress}
            disabled={isLoading}
            className="bg-blue-500 rounded-xl py-3 mt-4"
          >
            {isLoading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text className="text-white text-center font-bold">Sign Up</Text>
            )}
          </TouchableOpacity>
        </View>
        <View className="flex-row justify-center mt-4">
          <Text className="text-gray-500">Already have an account? </Text>
          <Link href="/sign-in">
            <Text className="text-blue-500 font-bold">Sign In</Text>
          </Link>
        </View>
      </View>
      <View nativeID="clerk-captcha" />
    </ScrollView>
  );
}
