// import { z } from "zod";

// export const companySchema = z.object({
//   name: z.string().min(2, "Company name must be at least 2 characters"),
//   location: z.string().min(2, "Location must be at least 2 characters"),
//   about: z
//     .string()
//     .min(10, "Please provide more information about your company"),
//   logo: z.string().min(1, "Please upload a logo"),
//   website: z.string().url("Please enter a valid website URL"),
//   xAccount: z.string().optional(),
// });


// export const jobSeekerSchema = z.object({
//   name: z.string().min(2,"Name must be at least 2 characters"),
//   about: z.string().min(10, "Please provide more information about yourself"),
//   resume: z.string().min(1, "Please upload a resume"),
// });

// export const jobSchema = z.object({
//   Title: z.string().min(2, "Title must be at least 2 characters"),
//   Condition: z.string().min(1, "Please select Vehical Condition"),
//   location: z.string().min(1, "Please select a location"),
//   salaryFrom: z.number().min(1, "Salary from is required"),
//   salaryTo: z.number().min(1, "Salary to is required"),
//   jobDescription: z.string().min(1, "Job description is required"),
//   benefits: z.array(z.string()).min(1, "Please select at least one benefit"),
//   companyName: z.string().min(1, "Company name is required"),
//   companyLocation: z.string().min(1, "Company location is required"),
//   companyLogo: z.string().min(1, "Company logo is required"),
//   companyWebsite: z.string().min(1, "Company website is required"),
//   companyXAccount: z.string().optional(),
//   companyDescription: z.string().min(1, "Company description is required"),
//   listingDuration: z.number().min(1, "Listing duration is required"),
// });


// export const matrimonySchema = z.object({
//   fullName: z.string().min(1, "Full name is required"),
//   gender: z.enum(["MALE", "FEMALE", "OTHER"]),
//   religion: z.string().min(1, "Religion is required"),
//   ethnicity: z.string().min(1, "Ethnicity is required"),
//   caste: z.string().optional(),
//   age: z.coerce.number().int().min(18, "Must be 18+"),
//   district: z.string().min(1, "District is required"),
//   description: z.string().min(20, "Description should be at least 20 characters"),
// });

import { z } from "zod";

export const companySchema = z.object({
  name: z.string().min(2),
  location: z.string().min(2),
  about: z.string().min(10),
  logo: z.string().min(1),
  website: z.string().url(),
  xAccount: z.string().optional(),
});

export const jobSeekerSchema = z.object({
  name: z.string().min(2),
  about: z.string().min(10),
  resume: z.string().min(1),
});

export const jobSchema = z.object({
  jobTitle: z.string().min(2),
  employmentType: z.string().min(1),
  location: z.string().min(1),
  salaryFrom: z.number().min(1),
  salaryTo: z.number().min(1),
  jobDescription: z.string().min(1),
  benefits: z.array(z.string()).min(1),
  listingDuration: z.number().min(1),
  companyName: z.string().min(1),
  companyLocation: z.string().min(1),
  companyLogo: z.string().min(1),
  companyWebsite: z.string().min(1),
  companyXAccount: z.string().optional(),
  companyDescription: z.string().min(1),
});

// export const matrimonySchema = z.object({
//   fullName: z.string().min(1),
//   gender: z.enum(["MALE", "FEMALE", "OTHER"]),
//   religion: z.string().min(1),
//   ethnicity: z.string().min(1),
//   caste: z.string().optional(),
//   age: z.coerce.number().int().min(18),
//   district: z.string().min(1),
//   description: z.string().min(20),
// });


export const matrimonySchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().email("Invalid email"), // <-- add this
  gender: z.enum(["MALE", "FEMALE", "OTHER"]),
  religion: z.string().min(1, "Religion is required"),
  ethnicity: z.string().min(1, "Ethnicity is required"),
  caste: z.string().min(1, "Caste is required"),
  // age: z.number().int().min(18, "Must be 18+"), // ✅ changed here
  heightFeet: z.number().min(3).max(8),   // 3–8 feet
  heightInches: z.number().min(0).max(11), // 0–11 inches
  occupation: z.string().min(2, "Occupation is required"),
  district: z.string().min(1, "District is required"),
  description: z.string().min(20, "Description should be at least 20 characters"),

  isAnonymous: z.boolean().optional(),

  // phone: z.string()
  // .regex(/^[0-9]{10}$/, "Phone number must be 10 digits")
  // .optional(),

  phone: z
    .string()
    .regex(/^[0-9]{10}$/, "Phone number must be 10 digits")
    .optional()
    .or(z.literal("")), // allows empty string as optional input

  age: z.number()
    .int()
    .min(new Date().getFullYear() - 80, "Birth year too early")
    .max(new Date().getFullYear() - 18, "Must be at least 18 years old"),


});
