import z from "zod";

export const signUpSchemas = z.object({
  username: z.string().min(3, "Username at least 3 characters"),
  email: z.email("Enter correct email"),
  password: z.string().min(6, "Password must be at least six characters"),
});

export const logInSchemas = z.object({
  email: z.email("Enter correct email"),
  password: z.string().min(6, "Password must be at least six characters"),
});

export const toggleDeviceSchema = z.object({
  id: z.uuid("Invalid device id"),
  isOn: z.boolean(),
});

export const toggleLockSchema = z.object({
  id: z.uuid("invalid device id"),
  isLocked: z.boolean(),
});

export const setTemperatureSchema = z.object({
  id: z.uuid("Invalid device id"),
  targetTemp: z.number()
               .min(15, "The lowest temperature is 15°C")
               .max(28, "The highest temperature is 28°C"),
})

export const stepTemperatureSchema = z.object({
    id: z.uuid("Invalid device id")
})
