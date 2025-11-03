"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { matrimonySchema } from "@/app/utils/zodSchemas";
import { z } from "zod";
import { createMatrimonyPost } from "@/app/actions";
import { useRouter } from "next/navigation";

type MatrimonyFormData = z.infer<typeof matrimonySchema>;

interface Props {
  userName: string;
  userEmail: string;
}

export function CreateMatrimonyForm({ userName, userEmail }: Props) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showGuidelines, setShowGuidelines] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [formDataToSubmit, setFormDataToSubmit] = useState<MatrimonyFormData | null>(null);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<MatrimonyFormData>({
    resolver: zodResolver(matrimonySchema),
    defaultValues: {
      fullName: userName,
      gender: "MALE",
      religion: "",
      email: userEmail,
      ethnicity: "",
      caste: "",
      age: 18,
      district: "",
      description: "",
    },
  });

  const onSubmit = (data: MatrimonyFormData) => {
    setFormDataToSubmit(data);
    setShowGuidelines(true);
  };

  const handleConfirm = async () => {
    if (!formDataToSubmit) return;
    setShowGuidelines(false);
    setLoading(true);
    setErrorMsg(null);
    setSuccess(false);

    try {
      const res = await createMatrimonyPost(formDataToSubmit);
      if (res.success) {
        reset({
          fullName: userName,
          gender: "MALE",
          religion: "",
          ethnicity: "",
          caste: "",
          age: 18,
          email: userEmail,
          heightFeet: 5,
          heightInches: 6,
          occupation: "",
          district: "",
          description: "",
          isAnonymous: false,
        });
        setShowSuccessPopup(true);
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Common input styles for both light & dark mode
  const inputClasses =
    "mt-1 w-full rounded border px-3 py-2 " +
    "bg-white text-gray-900 " +
    "dark:bg-gray-800 dark:text-white dark:border-gray-600";

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Email (read-only) */}
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input
            type="email"
            {...register("email")}
            value={userEmail}
            readOnly
            className={`${inputClasses} cursor-not-allowed`}
          />
        </div>

        {/* Full Name */}
        <div>
          <label className="block text-sm font-medium">Full Name (සම්පූර්ණ නම)</label>
          <input {...register("fullName")} className={inputClasses} />
          {errors.fullName && (
            <p className="text-red-500 text-sm">{errors.fullName.message}</p>
          )}
        </div>

        {/* Gender */}
        <div>
          <label className="block text-sm font-medium">Gender</label>
          <select {...register("gender")} className={inputClasses}>
            <option value="MALE">පුරුෂ / Male</option>
            <option value="FEMALE">ස්ත්‍රී / Female</option>
          </select>
          {errors.gender && (
            <p className="text-red-500 text-sm">{errors.gender.message}</p>
          )}
        </div>

        {/* Religion */}
        <div>
          <label className="block text-sm font-medium">Religion (ආගම)</label>
          <select {...register("religion")} className={inputClasses}>
            <option value="Buddhism">බෞද්ධ / Buddhism</option>
            <option value="Catholic">ක්‍රිස්තියානි / Catholic</option>
            <option value="Islam">ඉස්ලාම් / Islam</option>
            <option value="Hindu">හින්දු / Hindu</option>
          </select>
          {errors.religion && (
            <p className="text-red-500 text-sm">{errors.religion.message}</p>
          )}
        </div>

        {/* Ethnicity */}
        <div>
          <label className="block text-sm font-medium">Ethnicity</label>
          <select {...register("ethnicity")} className={inputClasses}>
            <option value="Sinhalese">සිංහල / Sinhalese</option>
            <option value="Tamils">දෙමළ / Tamils</option>
            <option value="Muslims">මුස්ලිම් / Muslims</option>
            <option value="Burghers">බර්ගර් / Burghers</option>
            <option value="Other">වෙනත් / Other</option>
          </select>
          {errors.ethnicity && (
            <p className="text-red-500 text-sm">{errors.ethnicity.message}</p>
          )}
        </div>

        {/* Caste */}
        <div>
          <label className="block text-sm font-medium">Caste (optional)</label>
          <select {...register("caste")} className={inputClasses}>
            <option value="Bathgama">බත්ගම / Bathgama</option>
            <option value="Choliya">චෝලිය / Choliya</option>
            <option value="ColomboChetti">කොලඹ හෙට්ටි / Colombo Chetti</option>
            <option value="Dewa">දේව / Dewa</option>
            <option value="Durawa">දුරාව / Durawa</option>
            <option value="Govigama">ගොවිගම / Govigama</option>
            <option value="Hunu">හුණු / Hunu</option>
            <option value="Karava">කරාව / Karava</option>
            <option value="Kubal">කුඹල් / Kubal</option>
            <option value="Nekath">නැකැත් / Nekath</option>
            <option value="Oli">ඔලි / Oli</option>
            <option value="Panna">පන්න / Panna</option>
            <option value="Radala">රදල / Radala</option>
            <option value="Rajaka">රජක / Rajaka</option>
            <option value="Salagama">සලාගම / Salagama</option>
            <option value="Vishwa">විශ්ව / Vishwa</option>
            <option value="Other">වෙනත් / Other</option>
          </select>
          {errors.caste && (
            <p className="text-red-500 text-sm">{errors.caste.message}</p>
          )}
        </div>

        {/* Birth Year */}
        <div>
          <label className="block text-sm font-medium">Birth Year (උපන් වර්ෂය)</label>
          <select
            {...register("age", { valueAsNumber: true })}
            className={inputClasses}
          >
            <option value="">Select Birth Year</option>
            {Array.from({ length: 63 }, (_, i) => {
              const year = new Date().getFullYear() - 18 - i;
              return (
                <option key={year} value={year}>
                  {year}
                </option>
              );
            })}
          </select>
          {errors.age && (
            <p className="text-red-500 text-sm">{errors.age.message}</p>
          )}
        </div>

        {/* District */}
        <div>
          <label className="block text-sm font-medium">District</label>
          <select {...register("district")} className={inputClasses}>
            <option value="Colombo">කොළඹ / Colombo</option>
            <option value="Gampaha">ගම්පහ / Gampaha</option>
            <option value="Kalutara">කළුතර / Kalutara</option>
            <option value="Kandy">මහනුවර / Kandy</option>
            <option value="Matale">මාතලේ / Matale</option>
            <option value="Nuwara Eliya">නුවරඑළිය / Nuwara Eliya</option>
            <option value="Galle">ගාල්ල / Galle</option>
            <option value="Matara">මාතර / Matara</option>
            <option value="Hambantota">හම්බන්තොට / Hambantota</option>
            <option value="Jaffna">යාපනය / Jaffna</option>
            <option value="Kilinochchi">කිලිනොච්චි / Kilinochchi</option>
            <option value="Mannar">මන්නාරම / Mannar</option>
            <option value="Mullaitivu">මුලතිව් / Mullaitivu</option>
            <option value="Vavuniya">වවුනියාව / Vavuniya</option>
            <option value="Trincomalee">ත්‍රිකුණාමලය / Trincomalee</option>
            <option value="Batticaloa">මඩකලපුව / Batticaloa</option>
            <option value="Ampara">අම්පාර / Ampara</option>
            <option value="Kurunegala">කුරුණෑගල / Kurunegala</option>
            <option value="Puttalam">පුත්තලම / Puttalam</option>
            <option value="Anuradhapura">අනුරාධපුරය / Anuradhapura</option>
            <option value="Polonnaruwa">පොළොන්නරුව / Polonnaruwa</option>
            <option value="Badulla">බදුල්ල / Badulla</option>
            <option value="Monaragala">මොණරාගල / Monaragala</option>
            <option value="Ratnapura">රත්නපුර / Ratnapura</option>
            <option value="Kegalle">කෑගල්ල / Kegalle</option>
          </select>
          {errors.district && (
            <p className="text-red-500 text-sm">{errors.district.message}</p>
          )}
        </div>

        {/* Height */}
        <div>
          <label className="block text-sm font-medium">Height</label>
          <div className="flex gap-2">
            <input
              type="number"
              {...register("heightFeet", { valueAsNumber: true })}
              className={`${inputClasses} w-1/2`}
              min={3}
              max={8}
              placeholder="Feet:5"
            />
            <input
              type="number"
              {...register("heightInches", { valueAsNumber: true })}
              className={`${inputClasses} w-1/2`}
              min={0}
              max={11}
              placeholder="Inches:8"
            />
          </div>
          {(errors.heightFeet || errors.heightInches) && (
            <p className="text-red-500 text-sm">
              {errors.heightFeet?.message || errors.heightInches?.message}
            </p>
          )}
        </div>

        {/* Occupation */}
        <div>
          <label className="block text-sm font-medium">Occupation (රැකියාව) </label>
          <input {...register("occupation")} className={inputClasses} />
          {errors.occupation && (
            <p className="text-red-500 text-sm">{errors.occupation.message}</p>
          )}
        </div>

        {/* Phone Number (Optional) */}
        <div>
          <label className="block text-sm font-medium">Phone Number (Optional)</label>
          <input
            type="tel"
            {...register("phone")}
            className={inputClasses}
            placeholder="07XXXXXXXX"
          />
          {errors.phone && <p className="text-red-500 text-sm">{errors.phone.message}</p>}
        </div>

        {/* Anonymous Posting */}
        <div className="flex items-center">
          <label className="inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              {...register("isAnonymous")}
              className="sr-only peer"
            />

            {/* Track */}
            <div className="relative w-11 h-6 bg-gray-300 rounded-full transition-colors duration-300 peer-checked:bg-green-500">
              {/* Knob inside track */}
              <span className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-md transition-transform duration-300 peer-checked:translate-x-5"></span>
            </div>

            {/* Label */}
            <span className="ml-3 text-sm font-medium">
              Post Anonymously (Hide my email & phone) (නිර්නාමිකව පළකරන්න)
            </span>
          </label>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium">Description (සම්පූර්ණ විස්තරය) </label>
          <textarea
            {...register("description")}
            className={`${inputClasses} resize-none`}
            rows={5}
          />
          {errors.description && (
            <p className="text-red-500 text-sm">{errors.description.message}</p>
          )}
        </div>

        {/* Submit */}
        <div>
          <button
            type="submit"
            disabled={loading}
            className="bg-yellow-400 text-black px-4 py-2 rounded hover:bg-yellow-500 disabled:opacity-50"
          >
            {loading ? "Submitting..." : "Publish / පළකරන්න"}
          </button>
        </div>

        {/* Error messages */}
        {errorMsg && <p className="text-red-600">{errorMsg}</p>}
      </form>

      {/* Guidelines Popup */}
      {showGuidelines && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg max-w-md w-full">
            <h2 className="text-lg font-bold mb-4">Posting Guidelines</h2>
            <ul className="list-disc pl-5 mb-4 text-sm">
              <li>Ensure all information provided is accurate and truthful.</li>
              <li>Be respectful and avoid any discriminatory or offensive language in your description.</li>
              <li>If posting anonymously, Your phone number and email will not be publicly displayed. Your name and other details will appear on your profile..</li>
              <li>Posts that violate community terms will be reviewed and may be removed.</li>
              <li>Respect the privacy of others and do not share unauthorized information.</li>
            </ul>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowGuidelines(false)}
                className="px-4 py-2 bg-gray-300 dark:bg-gray-600 text-black dark:text-white rounded hover:bg-gray-400 dark:hover:bg-gray-500"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirm}
                className="px-4 py-2 bg-yellow-400 text-black rounded hover:bg-yellow-500"
              >
                Agree & Post
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Popup */}
      {showSuccessPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg max-w-md w-full">
            <h2 className="text-lg font-bold mb-4">Success</h2>
            <p className="mb-4">Your ad has been posted successfully!</p>
            <div className="flex justify-end">
              <button
                onClick={() => {
                  setShowSuccessPopup(false);
                  router.push("/results");
                }}
                className="px-4 py-2 bg-yellow-400 text-black rounded hover:bg-yellow-500"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// // "use client";

// // import { useState } from "react";
// // import { useForm } from "react-hook-form";
// // import { zodResolver } from "@hookform/resolvers/zod";
// // import { matrimonySchema } from "@/app/utils/zodSchemas";
// // import { z } from "zod";
// // import { createMatrimonyPost } from "@/app/actions";

// // type MatrimonyFormData = z.infer<typeof matrimonySchema>;

// // interface Props {
// //   userName: string;
// //   userEmail: string;
// // }

// // export function CreateMatrimonyForm({ userName, userEmail }: Props) {
// //   const [loading, setLoading] = useState(false);
// //   const [success, setSuccess] = useState(false);
// //   const [errorMsg, setErrorMsg] = useState<string | null>(null);
// //   const [isPreview, setIsPreview] = useState(false);
// //   const [formData, setFormData] = useState<MatrimonyFormData | null>(null);

// //   const {
// //     register,
// //     handleSubmit,
// //     formState: { errors },
// //     reset,
// //   } = useForm<MatrimonyFormData>({
// //     resolver: zodResolver(matrimonySchema),
// //     defaultValues: {
// //       fullName: userName,
// //       gender: "MALE",
// //       religion: "",
// //       email: userEmail,
// //       ethnicity: "",
// //       caste: "",
// //       age: 18,
// //       district: "",
// //       description: "",
// //       heightFeet: 5,
// //       heightInches: 6,
// //       occupation: "",
// //       phone: "",
// //     },
// //   });

// //   const onSubmit = async (data: MatrimonyFormData) => {
// //     if (isPreview) {
// //       setLoading(true);
// //       setErrorMsg(null);
// //       setSuccess(false);

// //       try {
// //         const res = await createMatrimonyPost(data);
// //         if (res.success) {
// //           setSuccess(true);
// //           setIsPreview(false);
// //           reset({
// //             fullName: userName,
// //             gender: "MALE",
// //             religion: "",
// //             ethnicity: "",
// //             caste: "",
// //             age: 18,
// //             email: userEmail,
// //             heightFeet: 5,
// //             heightInches: 6,
// //             occupation: "",
// //             district: "",
// //             description: "",
// //             phone: "",
// //           });
// //           setFormData(null);
// //         }
// //       } catch (err: any) {
// //         console.error(err);
// //         setErrorMsg(err.message || "Something went wrong");
// //       } finally {
// //         setLoading(false);
// //       }
// //     } else {
// //       setFormData(data);
// //       setIsPreview(true);
// //     }
// //   };

// //   const handleEdit = () => {
// //     setIsPreview(false);
// //   };

// //   // Common input styles for both light & dark mode
// //   const inputClasses =
// //     "mt-1 w-full rounded border px-3 py-2 " +
// //     "bg-white text-gray-900 " +
// //     "dark:bg-gray-800 dark:text-white dark:border-gray-600";

// //   // Translation maps for preview
// //   const genderTranslations: Record<string, string> = {
// //     MALE: "පුරුෂ / Male",
// //     FEMALE: "ස්ත්‍රී / Female",
// //   };

// //   const religionTranslations: Record<string, string> = {
// //     Buddhism: "බෞද්ධ / Buddhism",
// //     Catholic: "ක්‍රිස්තියානි / Catholic",
// //     Islam: "ඉස්ලාම් / Islam",
// //     Hindu: "හින්දු / Hindu",
// //   };

// //   const ethnicityTranslations: Record<string, string> = {
// //     Sinhalese: "සිංහල / Sinhalese",
// //     Tamils: "දෙමළ / Tamils",
// //     Muslims: "මුස්ලිම් / Muslims",
// //     Burghers: "බර්ගර් / Burghers",
// //     Other: "වෙනත් / Other",
// //   };

// //   const casteTranslations: Record<string, string> = {
// //     Bathgama: "බත්ගම / Bathgama",
// //     Choliya: "චෝලිය / Choliya",
// //     ColomboChetti: "කොලඹ හෙට්ටි / Colombo Chetti",
// //     Dewa: "දේව / Dewa",
// //     Durawa: "දුරාව / Durawa",
// //     Govigama: "ගොවිගම / Govigama",
// //     Hunu: "හුණු / Hunu",
// //     Karava: "කරාව / Karava",
// //     Kubal: "කුඹල් / Kubal",
// //     Nekath: "නැකැත් / Nekath",
// //     Oli: "ඔලි / Oli",
// //     Panna: "පන්න / Panna",
// //     Radala: "රදල / Radala",
// //     Rajaka: "රජක / Rajaka",
// //     Salagama: "සලාගම / Salagama",
// //     Vishwa: "විශ්ව / Vishwa",
// //     Other: "වෙනත් / Other",
// //   };

// //   const districtTranslations: Record<string, string> = {
// //     Colombo: "කොළඹ / Colombo",
// //     Gampaha: "ගම්පහ / Gampaha",
// //     Kalutara: "කළුතර / Kalutara",
// //     Kandy: "මහනුවර / Kandy",
// //     Matale: "මාතලේ / Matale",
// //     "Nuwara Eliya": "නුවරඑළිය / Nuwara Eliya",
// //     Galle: "ගාල්ල / Galle",
// //     Matara: "මාතර / Matara",
// //     Hambantota: "හම්බන්තොට / Hambantota",
// //     Jaffna: "යාපනය / Jaffna",
// //     Kilinochchi: "කිලිනොච්චි / Kilinochchi",
// //     Mannar: "මන්නාරම / Mannar",
// //     Mullaitivu: "මුලතිව් / Mullaitivu",
// //     Vavuniya: "වවුනියාව / Vavuniya",
// //     Trincomalee: "ත්‍රිකුණාමලය / Trincomalee",
// //     Batticaloa: "මඩකලපුව / Batticaloa",
// //     Ampara: "අම්පාර / Ampara",
// //     Kurunegala: "කුරුණෑගල / Kurunegala",
// //     Puttalam: "පුත්තලම / Puttalam",
// //     Anuradhapura: "අනුරාධපුරය / Anuradhapura",
// //     Polonnaruwa: "පොළොන්නරුව / Polonnaruwa",
// //     Badulla: "බදුල්ල / Badulla",
// //     Monaragala: "මොණරාගල / Monaragala",
// //     Ratnapura: "රත්නපුර / Ratnapura",
// //     Kegalle: "කෑගල්ල / Kegalle",
// //   };

// //   // Preview component with Sinhala translations
// //   const Preview = ({ data }: { data: MatrimonyFormData }) => (
// //     <div className="space-y-4 p-4 border rounded bg-gray-50 dark:bg-gray-800">
// //       <h2 className="text-lg font-semibold">Preview Your Matrimony Post / ඔබේ විවාහ යෝජනාව පෙරදසුන</h2>
// //       <div>
// //         <strong>Email / ඊමේල්:</strong> {data.email}
// //       </div>
// //       <div>
// //         <strong>Full Name / සම්පූර්ණ නම:</strong> {data.fullName}
// //       </div>
// //       <div>
// //         <strong>Gender / ස්ත්‍රී පුරුෂ භාවය:</strong> {genderTranslations[data.gender] || data.gender}
// //       </div>
// //       <div>
// //         <strong>Religion / ආගම:</strong> {religionTranslations[data.religion] || data.religion}
// //       </div>
// //       <div>
// //         <strong>Ethnicity / ජාතිය:</strong> {ethnicityTranslations[data.ethnicity] || data.ethnicity}
// //       </div>
// //       <div>
// //         <strong>Caste / කුලය (විකල්ප):</strong> {casteTranslations[data.caste] || data.caste || "Not specified / නිශ්චිතව දක්වා නැත"}
// //       </div>
// //       <div>
// //         <strong>Birth Year / උපන් වර්ෂය:</strong> {data.age}
// //       </div>
// //       <div>
// //         <strong>Height / උස:</strong> {data.heightFeet} feet / අඩි {data.heightInches} inches / අඟල්
// //       </div>
// //       <div>
// //         <strong>Occupation / රැකියාව:</strong> {data.occupation || "Not specified / නිශ්චිතව දක්වා නැත"}
// //       </div>
// //       <div>
// //         <strong>Phone / දුරකථන අංකය (විකල්ප):</strong> {data.phone || "Not specified / නිශ්චිතව දක්වා නැත"}
// //       </div>
// //       <div>
// //         <strong>District / දිස්ත්‍රික්කය:</strong> {districtTranslations[data.district] || data.district}
// //       </div>
// //       <div>
// //         <strong>Description / විස්තරය:</strong> {data.description || "Not specified / නිශ්චිතව දක්වා නැත"}
// //       </div>
// //       <div className="flex gap-4">
// //         <button
// //           type="button"
// //           onClick={handleEdit}
// //           className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
// //         >
// //           Edit / සංස්කරණය
// //         </button>
// //         <button
// //           type="submit"
// //           disabled={loading}
// //           className="bg-yellow-400 text-black px-4 py-2 rounded hover:bg-yellow-500 disabled:opacity-50"
// //         >
// //           {loading ? "Submitting... / ඉදිරිපත් කරමින්..." : "Publish / ප්‍රකාශයට පත් කරන්න"}
// //         </button>
// //       </div>
// //       {errorMsg && <p className="text-red-600">{errorMsg}</p>}
// //     </div>
// //   );

// //   return (
// //     <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
// //       {isPreview && formData ? (
// //         <Preview data={formData} />
// //       ) : (
// //         <>
// //           {/* Email (read-only) */}
// //           <div>
// //             <label className="block text-sm font-medium">Email / ඊමේල්</label>
// //             <input
// //               type="email"
// //               {...register("email")}
// //               value={userEmail}
// //               readOnly
// //               className={`${inputClasses} cursor-not-allowed`}
// //             />
// //           </div>

// //           {/* Full Name */}
// //           <div>
// //             <label className="block text-sm font-medium">Full Name / සම්පූර්ණ නම</label>
// //             <input {...register("fullName")} className={inputClasses} />
// //             {errors.fullName && (
// //               <p className="text-red-500 text-sm">{errors.fullName.message}</p>
// //             )}
// //           </div>

// //           {/* Gender */}
// //           <div>
// //             <label className="block text-sm font-medium">Gender / ස්ත්‍රී පුරුෂ භාවය</label>
// //             <select {...register("gender")} className={inputClasses}>
// //               <option value="MALE">පුරුෂ / Male</option>
// //               <option value="FEMALE">ස්ත්‍රී / Female</option>
// //             </select>
// //             {errors.gender && (
// //               <p className="text-red-500 text-sm">{errors.gender.message}</p>
// //             )}
// //           </div>

// //           {/* Religion */}
// //           <div>
// //             <label className="block text-sm font-medium">Religion / ආගම</label>
// //             <select {...register("religion")} className={inputClasses}>
// //               <option value="Buddhism">බෞද්ධ / Buddhism</option>
// //               <option value="Catholic">ක්‍රිස්තියානි / Catholic</option>
// //               <option value="Islam">ඉස්ලාම් / Islam</option>
// //               <option value="Hindu">හින්දු / Hindu</option>
// //             </select>
// //             {errors.religion && (
// //               <p className="text-red-500 text-sm">{errors.religion.message}</p>
// //             )}
// //           </div>

// //           {/* Ethnicity */}
// //           <div>
// //             <label className="block text-sm font-medium">Ethnicity / ජාතිය</label>
// //             <select {...register("ethnicity")} className={inputClasses}>
// //               <option value="Sinhalese">සිංහල / Sinhalese</option>
// //               <option value="Tamils">දෙමළ / Tamils</option>
// //               <option value="Muslims">මුස්ලිම් / Muslims</option>
// //               <option value="Burghers">බර්ගර් / Burghers</option>
// //               <option value="Other">වෙනත් / Other</option>
// //             </select>
// //             {errors.ethnicity && (
// //               <p className="text-red-500 text-sm">{errors.ethnicity.message}</p>
// //             )}
// //           </div>

// //           {/* Caste */}
// //           <div>
// //             <label className="block text-sm font-medium">Caste (optional) / කුලය (විකල්ප)</label>
// //             <select {...register("caste")} className={inputClasses}>
// //               <option value="Bathgama">බත්ගම / Bathgama</option>
// //               <option value="Choliya">චෝලිය / Choliya</option>
// //               <option value="ColomboChetti">කොලඹ හෙට්ටි / Colombo Chetti</option>
// //               <option value="Dewa">දේව / Dewa</option>
// //               <option value="Durawa">දුරාව / Durawa</option>
// //               <option value="Govigama">ගොවිගම / Govigama</option>
// //               <option value="Hunu">හුණු / Hunu</option>
// //               <option value="Karava">කරාව / Karava</option>
// //               <option value="Kubal">කුඹල් / Kubal</option>
// //               <option value="Nekath">නැකැත් / Nekath</option>
// //               <option value="Oli">ඔලි / Oli</option>
// //               <option value="Panna">පන්න / Panna</option>
// //               <option value="Radala">රදල / Radala</option>
// //               <option value="Rajaka">රජක / Rajaka</option>
// //               <option value="Salagama">සලාගම / Salagama</option>
// //               <option value="Vishwa">විශ්ව / Vishwa</option>
// //               <option value="Other">වෙනත් / Other</option>
// //             </select>
// //             {errors.caste && (
// //               <p className="text-red-500 text-sm">{errors.caste.message}</p>
// //             )}
// //           </div>

// //           {/* Birth Year */}
// //           <div>
// //             <label className="block text-sm font-medium">Birth Year / උපන් වර්ෂය</label>
// //             <select
// //               {...register("age", { valueAsNumber: true })}
// //               className={inputClasses}
// //             >
// //               <option value="">Select Birth Year / උපන් වර්ෂය තෝරන්න</option>
// //               {Array.from({ length: 63 }, (_, i) => {
// //                 const year = new Date().getFullYear() - 18 - i;
// //                 return (
// //                   <option key={year} value={year}>
// //                     {year}
// //                   </option>
// //                 );
// //               })}
// //             </select>
// //             {errors.age && (
// //               <p className="text-red-500 text-sm">{errors.age.message}</p>
// //             )}
// //           </div>

// //           {/* District */}
// //           <div>
// //             <label className="block text-sm font-medium">District / දිස්ත්‍රික්කය</label>
// //             <select {...register("district")} className={inputClasses}>
// //               <option value="Colombo">කොළඹ / Colombo</option>
// //               <option value="Gampaha">ගම්පහ / Gampaha</option>
// //               <option value="Kalutara">කළුතර / Kalutara</option>
// //               <option value="Kandy">මහනුවර / Kandy</option>
// //               <option value="Matale">මාතලේ / Matale</option>
// //               <option value="Nuwara Eliya">නුවරඑළිය / Nuwara Eliya</option>
// //               <option value="Galle">ගාල්ල / Galle</option>
// //               <option value="Matara">මාතර / Matara</option>
// //               <option value="Hambantota">හම්බන්තොට / Hambantota</option>
// //               <option value="Jaffna">යාපනය / Jaffna</option>
// //               <option value="Kilinochchi">කිලිනොච්චි / Kilinochchi</option>
// //               <option value="Mannar">මන්නාරම / Mannar</option>
// //               <option value="Mullaitivu">මුලතිව් / Mullaitivu</option>
// //               <option value="Vavuniya">වවුනියාව / Vavuniya</option>
// //               <option value="Trincomalee">ත්‍රිකුණාමලය / Trincomalee</option>
// //               <option value="Batticaloa">මඩකලපුව / Batticaloa</option>
// //               <option value="Ampara">අම්පාර / Ampara</option>
// //               <option value="Kurunegala">කුරුණෑගල / Kurunegala</option>
// //               <option value="Puttalam">පුත්තලම / Puttalam</option>
// //               <option value="Anuradhapura">අනුරාධපුරය / Anuradhapura</option>
// //               <option value="Polonnaruwa">පොළොන්නරුව / Polonnaruwa</option>
// //               <option value="Badulla">බදුල්ල / Badulla</option>
// //               <option value="Monaragala">මොණරාගල / Monaragala</option>
// //               <option value="Ratnapura">රත්නපුර / Ratnapura</option>
// //               <option value="Kegalle">කෑගල්ල / Kegalle</option>
// //             </select>
// //             {errors.district && (
// //               <p className="text-red-500 text-sm">{errors.district.message}</p>
// //             )}
// //           </div>

// //           {/* Height */}
// //           <div>
// //             <label className="block text-sm font-medium">Height / උස</label>
// //             <div className="flex gap-2">
// //               <input
// //                 type="number"
// //                 {...register("heightFeet", { valueAsNumber: true })}
// //                 className={`${inputClasses} w-1/2`}
// //                 min={3}
// //                 max={8}
// //                 placeholder="Feet / අඩි"
// //               />
// //               <input
// //                 type="number"
// //                 {...register("heightInches", { valueAsNumber: true })}
// //                 className={`${inputClasses} w-1/2`}
// //                 min={0}
// //                 max={11}
// //                 placeholder="Inches / අඟල්"
// //               />
// //             </div>
// //             {(errors.heightFeet || errors.heightInches) && (
// //               <p className="text-red-500 text-sm">
// //                 {errors.heightFeet?.message || errors.heightInches?.message}
// //               </p>
// //             )}
// //           </div>

// //           {/* Occupation */}
// //           <div>
// //             <label className="block text-sm font-medium">Occupation / රැකියාව</label>
// //             <input {...register("occupation")} className={inputClasses} />
// //             {errors.occupation && (
// //               <p className="text-red-500 text-sm">{errors.occupation.message}</p>
// //             )}
// //           </div>

// //           {/* Phone Number (Optional) */}
// //           <div>
// //             <label className="block text-sm font-medium">Phone Number (Optional) / දුරකථන අංකය (විකල්ප)</label>
// //             <input
// //               type="tel"
// //               {...register("phone")}
// //               className={inputClasses}
// //               placeholder="07XXXXXXXX"
// //             />
// //             {errors.phone && <p className="text-red-500 text-sm">{errors.phone.message}</p>}
// //           </div>

// //           {/* Description */}
// //           <div>
// //             <label className="block text-sm font-medium">Description / විස්තරය</label>
// //             <textarea
// //               {...register("description")}
// //               className={`${inputClasses} resize-none`}
// //               rows={5}
// //             />
// //             {errors.description && (
// //               <p className="text-red-500 text-sm">{errors.description.message}</p>
// //             )}
// //           </div>

// //           {/* Submit/Preview */}
// //           <div>
// //             <button
// //               type="submit"
// //               disabled={loading}
// //               className="bg-yellow-400 text-black px-4 py-2 rounded hover:bg-yellow-500 disabled:opacity-50"
// //             >
// //               {loading ? "Loading... / බාගත වෙමින්..." : "Preview / පෙරදසුන"}
// //             </button>
// //           </div>
// //         </>
// //       )}

// //       {/* Success message */}
// //       {success && (
// //         <p className="text-green-600">
// //           Created successfully! / සාර්ථකව තනන ලදී!
// //         </p>
// //       )}
// //     </form>
// //   );
// // }


// // // "use client";

// // // import { useState } from "react";
// // // import { useForm } from "react-hook-form";
// // // import { zodResolver } from "@hookform/resolvers/zod";
// // // import { matrimonySchema } from "@/app/utils/zodSchemas";
// // // import { z } from "zod";
// // // import { createMatrimonyPost } from "@/app/actions";

// // // type MatrimonyFormData = z.infer<typeof matrimonySchema>;

// // // interface Props {
// // //   userName: string;
// // //   userEmail: string;
// // // }

// // // export function CreateMatrimonyForm({ userName, userEmail }: Props) {
// // //   const [loading, setLoading] = useState(false);
// // //   const [success, setSuccess] = useState(false);
// // //   const [errorMsg, setErrorMsg] = useState<string | null>(null);
// // //   const [previewData, setPreviewData] = useState<MatrimonyFormData | null>(null);

// // //   const {
// // //     register,
// // //     handleSubmit,
// // //     formState: { errors },
// // //     reset,
// // //   } = useForm<MatrimonyFormData>({
// // //     resolver: zodResolver(matrimonySchema),
// // //     defaultValues: {
// // //       fullName: userName,
// // //       gender: "MALE",
// // //       religion: "",
// // //       ethnicity: "",
// // //       caste: "",
// // //       age: 18,
// // //       heightFeet: 5,
// // //       heightInches: 6,
// // //       occupation: "",
// // //       district: "",
// // //       description: "",
// // //     },
// // //   });

// // //   const confirmSubmit = async () => {
// // //     if (!previewData) return;
// // //     setLoading(true);
// // //     setErrorMsg(null);
// // //     setSuccess(false);

// // //     try {
// // //       const res = await createMatrimonyPost({
// // //         ...previewData,
// // //         email: userEmail,
// // //       });
// // //       if (res.success) {
// // //         setSuccess(true);
// // //         setPreviewData(null); // close modal
// // //         reset();
// // //       }
// // //     } catch (err: any) {
// // //       console.error(err);
// // //       setErrorMsg(err.message || "Something went wrong");
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   const handlePreview = (data: MatrimonyFormData) => {
// // //     setPreviewData(data);
// // //   };

// // //   const inputClasses =
// // //     "mt-1 w-full rounded border px-3 py-2 " +
// // //     "bg-white text-gray-900 " +
// // //     "dark:bg-gray-800 dark:text-white dark:border-gray-600";

// // //   return (
// // //     <>
// // //       {/* Form */}
// // //       <form onSubmit={handleSubmit(handlePreview)} className="space-y-4">
// // //         {/* Email */}
// // //         <div>
// // //           <label className="block text-sm font-medium">Email</label>
// // //           <input
// // //             type="email"
// // //             value={userEmail}
// // //             readOnly
// // //             className={`${inputClasses} cursor-not-allowed`}
// // //           />
// // //         </div>

// // //         {/* Full Name */}
// // //         <div>
// // //           <label className="block text-sm font-medium">Full Name</label>
// // //           <input {...register("fullName")} className={inputClasses} />
// // //           {errors.fullName && (
// // //             <p className="text-red-500 text-sm">{errors.fullName.message}</p>
// // //           )}
// // //         </div>

// // //         {/* Gender */}
// // //         <div>
// // //           <label className="block text-sm font-medium">Gender</label>
// // //           <select {...register("gender")} className={inputClasses}>
// // //             <option value="MALE">පුරුෂ / Male</option>
// // //             <option value="FEMALE">ස්ත්‍රී / Female</option>
// // //           </select>
// // //         </div>

// // //         {/* Religion */}
// // //         <div>
// // //           <label className="block text-sm font-medium">Religion</label>
// // //           <select {...register("religion")} className={inputClasses}>
// // //             <option value="Buddhism">බෞද්ධ / Buddhism</option>
// // //             <option value="Catholic">ක්‍රිස්තියානි / Catholic</option>
// // //             <option value="Islam">ඉස්ලාම් / Islam</option>
// // //             <option value="Hindu">හින්දු / Hindu</option>
// // //           </select>
// // //         </div>

// // //         {/* Ethnicity */}
// // //         <div>
// // //           <label className="block text-sm font-medium">Ethnicity</label>
// // //           <select {...register("ethnicity")} className={inputClasses}>
// // //             <option value="Sinhalese">සිංහල / Sinhalese</option>
// // //             <option value="Tamils">දෙමළ / Tamils</option>
// // //             <option value="Muslims">මුස්ලිම් / Muslims</option>
// // //             <option value="Burghers">බර්ගර් / Burghers</option>
// // //             <option value="Other">වෙනත් / Other</option>
// // //           </select>
// // //         </div>

// // //         {/* District */}
// // //         <div>
// // //           <label className="block text-sm font-medium">District</label>
// // //           <select {...register("district")} className={inputClasses}>
// // //             <option value="Colombo">කොළඹ / Colombo</option>
// // //             <option value="Gampaha">ගම්පහ / Gampaha</option>
// // //             <option value="Kandy">මහනුවර / Kandy</option>
// // //             {/* Add others */}
// // //           </select>
// // //         </div>






// // //         {/* Height */}
// // //         <div>
// // //           <label className="block text-sm font-medium">Height</label>
// // //           <div className="flex gap-2">
// // //             <input
// // //               type="number"
// // //               {...register("heightFeet", { valueAsNumber: true })}
// // //               className={`${inputClasses} w-1/2`}
// // //               placeholder="Feet"
// // //             />
// // //             <input
// // //               type="number"
// // //               {...register("heightInches", { valueAsNumber: true })}
// // //               className={`${inputClasses} w-1/2`}
// // //               placeholder="Inches"
// // //             />
// // //           </div>
// // //         </div>

// // //         {/* Occupation */}
// // //         <div>
// // //           <label className="block text-sm font-medium">Occupation</label>
// // //           <input {...register("occupation")} className={inputClasses} />
// // //         </div>

// // //         {/* Description */}
// // //         <div>
// // //           <label className="block text-sm font-medium">Description</label>
// // //           <textarea
// // //             {...register("description")}
// // //             className={`${inputClasses} resize-none`}
// // //             rows={5}
// // //           />
// // //         </div>

// // //         {/* Preview button */}
// // //         <div>
// // //           <button
// // //             type="submit"
// // //             className="bg-yellow-400 text-black px-4 py-2 rounded hover:bg-yellow-500 disabled:opacity-50"
// // //           >
// // //             Preview
// // //           </button>
// // //         </div>
// // //       </form>

// // //       {/* Modal */}
// // //       {previewData && (
// // //         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
// // //           <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg w-full max-w-lg p-6">
// // //             <h2 className="text-lg font-bold mb-3">Preview Your Post</h2>

// // //             <div className="space-y-2">
// // //               <p><strong>Full Name:</strong> {previewData.fullName}</p>
// // //               <p><strong>Gender:</strong> {previewData.gender}</p>
// // //               <p><strong>Religion:</strong> {previewData.religion}</p>
// // //               <p><strong>Ethnicity:</strong> {previewData.ethnicity}</p>
// // //               <p><strong>District:</strong> {previewData.district}</p>
// // //               <p>
// // //                 <strong>Height:</strong> {previewData.heightFeet} ft {previewData.heightInches} in
// // //               </p>
// // //               <p><strong>Occupation:</strong> {previewData.occupation}</p>
// // //               <p><strong>Description:</strong> {previewData.description}</p>
// // //             </div>

// // //             <div className="flex gap-2 mt-6 justify-end">
// // //               <button
// // //                 onClick={() => setPreviewData(null)}
// // //                 className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
// // //               >
// // //                 Back & Edit
// // //               </button>
// // //               <button
// // //                 onClick={confirmSubmit}
// // //                 disabled={loading}
// // //                 className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 disabled:opacity-50"
// // //               >
// // //                 {loading ? "Submitting..." : "Confirm & Submit"}
// // //               </button>
// // //             </div>

// // //             {success && <p className="text-green-600 mt-2">Created successfully!</p>}
// // //             {errorMsg && <p className="text-red-600 mt-2">{errorMsg}</p>}
// // //           </div>
// // //         </div>
// // //       )}
// // //     </>
// // //   );
// // // }




// // // // "use client";

// // // // import { useState } from "react";
// // // // import { useForm } from "react-hook-form";
// // // // import { zodResolver } from "@hookform/resolvers/zod";
// // // // import { matrimonySchema } from "@/app/utils/zodSchemas";
// // // // import { z } from "zod";
// // // // import { createMatrimonyPost } from "@/app/actions";

// // // // type MatrimonyFormData = z.infer<typeof matrimonySchema>;

// // // // interface Props {
// // // //   userName: string;
// // // //   userEmail: string;
// // // // }

// // // // export function CreateMatrimonyForm({ userName, userEmail }: Props) {
// // // //   const [loading, setLoading] = useState(false);
// // // //   const [success, setSuccess] = useState(false);
// // // //   const [errorMsg, setErrorMsg] = useState<string | null>(null);

// // // //   const {
// // // //     register,
// // // //     handleSubmit,
// // // //     formState: { errors },
// // // //     reset,
// // // //   } = useForm<MatrimonyFormData>({
// // // //     resolver: zodResolver(matrimonySchema),
// // // //     defaultValues: {
// // // //       fullName: userName,
// // // //       gender: "MALE",
// // // //       religion: "",
// // // //       ethnicity: "",
// // // //       caste: "",
// // // //       age: 18,
// // // //       district: "",
// // // //       description: "",
// // // //     },
// // // //   });

// // // //   const onSubmit = async (data: MatrimonyFormData) => {
// // // //     setLoading(true);
// // // //     setErrorMsg(null);
// // // //     setSuccess(false);

// // // //     try {
// // // //       const res = await createMatrimonyPost(data);
// // // //       if (res.success) {
// // // //         setSuccess(true);
// // // //         reset({
// // // //           fullName: userName,
// // // //           gender: "MALE",
// // // //           religion: "",
// // // //           ethnicity: "",
// // // //           caste: "",
// // // //           age: 18,
// // // //           district: "",
// // // //           description: "",
// // // //         });
// // // //       }
// // // //     } catch (err: any) {
// // // //       console.error(err);
// // // //       setErrorMsg(err.message || "Something went wrong");
// // // //     } finally {
// // // //       setLoading(false);
// // // //     }
// // // //   };

// // // //   return (
// // // //     <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
// // // //     {/* Email (read-only) */}
// // // //         <div>
// // // //         <label className="block text-sm font-medium">Email</label>
// // // //         <input
// // // //             type="email"
// // // //             value={userEmail} // pre-filled from props
// // // //             readOnly
// // // //             // className="mt-1 w-full rounded border px-3 py-2 bg-gray-100 cursor-not-allowed"
// // // //                 className="mt-1 w-full rounded border px-3 py-2 bg-gray-200 cursor-not-allowed text-gray-700"

// // // //         />
// // // //         </div>

// // // //       {/* Full Name */}
// // // //       <div>
// // // //         <label className="block text-sm font-medium">Full Name</label>
// // // //         <input
// // // //           {...register("fullName")}
// // // //           className="mt-1 w-full rounded border px-3 py-2"
// // // //         />
// // // //         {errors.fullName && (
// // // //           <p className="text-red-500 text-sm">{errors.fullName.message}</p>
// // // //         )}
// // // //       </div>

// // // //       {/* Gender */}
// // // //       <div>
// // // //         <label className="block text-sm font-medium">Gender</label>
// // // //         <select {...register("gender")} className="mt-1 w-full rounded border px-3 py-2">
// // // //           <option value="MALE">පුරුෂ/Male</option>
// // // //           <option value="FEMALE">ස්ත්‍රී/Female</option>
// // // //         </select>
// // // //         {errors.gender && (
// // // //           <p className="text-red-500 text-sm">{errors.gender.message}</p>
// // // //         )}
// // // //       </div>

// // // //       {/* Religion */}
// // // //       <div>
// // // //         <label className="block text-sm font-medium">Religion</label>
// // // //         {/* <input {...register("religion")} className="mt-1 w-full rounded border px-3 py-2" />
// // // //         {errors.religion && (
// // // //           <p className="text-red-500 text-sm">{errors.religion.message}</p>
// // // //         )} */}
// // // //         <select {...register("religion")} className="mt-1 w-full rounded border px-3 py-2">
// // // //           <option value="Buddhism">බෞද්ධ/Buddhism</option>
// // // //           <option value="Catholic">ක්‍රිස්තියානි/Catholic</option>
// // // //           <option value="Islam">ඉස්ලාම්/Islam</option>
// // // //           <option value="Hindu">හින්දු/Hindu</option>
// // // //         </select>
// // // //         {errors.gender && (
// // // //           <p className="text-red-500 text-sm">{errors.gender.message}</p>
// // // //         )}
// // // //       </div>

// // // //       {/* Ethnicity */}
// // // //       <div>
// // // //         <label className="block text-sm font-medium">Ethnicity</label>
// // // //         {/* <input {...register("ethnicity")} className="mt-1 w-full rounded border px-3 py-2" />
// // // //         {errors.ethnicity && (
// // // //           <p className="text-red-500 text-sm">{errors.ethnicity.message}</p>
// // // //         )} */}
// // // //         <select {...register("ethnicity")} className="mt-1 w-full rounded border px-3 py-2">
// // // //           <option value="Sinhalese">සිංහල/Sinhalese</option>
// // // //           <option value="Tamils">දෙමළ/Tamils</option>
// // // //           <option value="Muslims">මුස්ලිම්/Muslims</option>
// // // //           <option value="Burghers">බර්ගර්/Burghers</option>
// // // //           <option value="Other">වෙනත්/Other</option>
// // // //         </select>
// // // //         {errors.ethnicity && (
// // // //           <p className="text-red-500 text-sm">{errors.ethnicity.message}</p>
// // // //         )}
// // // //       </div>

// // // //       {/* Caste */}
// // // //       <div>
// // // //         <label className="block text-sm font-medium">Caste (optional)</label>
// // // //         <select {...register("caste")} className="mt-1 w-full rounded border px-3 py-2">
// // // //         <option value="Bathgama">බත්ගම/Bathgama</option>
// // // //         <option value="Choliya">චෝලිය/Choliya</option>
// // // //         <option value="ColomboChetti">කොලඹ හෙට්ටි/Colombo Chetti</option>
// // // //         <option value="Dewa">දේව/Dewa</option>
// // // //         <option value="Durawa">දුරාව/Durawa</option>
// // // //         <option value="Govigama">ගොවිගම/Govigama</option>
// // // //         <option value="Hunu">හුණු/Hunu</option>
// // // //         <option value="Karava">කරාව/Karava</option>
// // // //         <option value="Kubal">කුඹල්/Kubal</option>
// // // //         <option value="Nekath">නැකැත්/Nekath</option>
// // // //         <option value="Oli">ඔලි/Oli</option>
// // // //         <option value="Panna">පන්න/Panna</option>
// // // //         <option value="Radala">රදල/Radala</option>
// // // //         <option value="Rajaka">රජක/Rajaka</option>
// // // //         <option value="Salagama">සලාගම/Salagama</option>
// // // //         <option value="Vishwa">විශ්ව/Vishwa</option>
// // // //         <option value="Other">වෙනත්/Other</option>
// // // //         </select>
// // // //         {errors.caste && (
// // // //           <p className="text-red-500 text-sm">{errors.caste.message}</p>
// // // //         )}
// // // //       </div>

// // // //       {/* Age */}
// // // //       <div>
// // // //         <label className="block text-sm font-medium">Age</label>
// // // //         <input
// // // //           type="number"
// // // //           {...register("age", { valueAsNumber: true })} // ✅ Fix type mismatch
// // // //           className="mt-1 w-full rounded border px-3 py-2"
// // // //           min={18}
// // // //         />
// // // //         {errors.age && <p className="text-red-500 text-sm">{errors.age.message}</p>}
// // // //       </div>

// // // //       {/* District */}
// // // //       <div>
// // // //         <label className="block text-sm font-medium">District</label>
// // // //         {/* <input {...register("district")} className="mt-1 w-full rounded border px-3 py-2" /> */}
// // // //         <select {...register("caste")} className="mt-1 w-full rounded border px-3 py-2">
// // // //         <option value="Colombo">කොළඹ / Colombo</option>
// // // //         <option value="Gampaha">ගම්පහ / Gampaha</option>
// // // //         <option value="Kalutara">කළුතර / Kalutara</option>
// // // //         <option value="Kandy">මහනුවර / Kandy</option>
// // // //         <option value="Matale">මාතලේ / Matale</option>
// // // //         <option value="Nuwara Eliya">නුවරඑළිය / Nuwara Eliya</option>
// // // //         <option value="Galle">ගාල්ල / Galle</option>
// // // //         <option value="Matara">මාතර / Matara</option>
// // // //         <option value="Hambantota">හම්බන්තොට / Hambantota</option>
// // // //         <option value="Jaffna">යාපනය / Jaffna</option>
// // // //         <option value="Kilinochchi">කිලිනොච්චි / Kilinochchi</option>
// // // //         <option value="Mannar">මන්නාරම / Mannar</option>
// // // //         <option value="Mullaitivu">මුලතිව් / Mullaitivu</option>
// // // //         <option value="Vavuniya">වවුනියාව / Vavuniya</option>
// // // //         <option value="Trincomalee">ත්‍රිකුණාමලය / Trincomalee</option>
// // // //         <option value="Batticaloa">මඩකලපුව / Batticaloa</option>
// // // //         <option value="Ampara">අම්පාර / Ampara</option>
// // // //         <option value="Kurunegala">කුරුණෑගල / Kurunegala</option>
// // // //         <option value="Puttalam">පුත්තලම / Puttalam</option>
// // // //         <option value="Anuradhapura">අනුරාධපුරය / Anuradhapura</option>
// // // //         <option value="Polonnaruwa">පොළොන්නරුව / Polonnaruwa</option>
// // // //         <option value="Badulla">බදුල්ල / Badulla</option>
// // // //         <option value="Monaragala">මොණරාගල / Monaragala</option>
// // // //         <option value="Ratnapura">රත්නපුර / Ratnapura</option>
// // // //         <option value="Kegalle">කෑගල්ල / Kegalle</option>

// // // //         </select>
// // // //         {errors.district && (
// // // //           <p className="text-red-500 text-sm">{errors.district.message}</p>
// // // //         )}
// // // //       </div>

// // // //       {/* Description */}
// // // //       <div>
// // // //         <label className="block text-sm font-medium">Description</label>
// // // //         <textarea
// // // //           {...register("description")}
// // // //           className="mt-1 w-full rounded border px-3 py-2"
// // // //           rows={5}
// // // //         />
// // // //         {errors.description && (
// // // //           <p className="text-red-500 text-sm">{errors.description.message}</p>
// // // //         )}
// // // //       </div>

// // // //       {/* Submit */}
// // // //       <div>
// // // //         <button
// // // //           type="submit"
// // // //           disabled={loading}
// // // //           className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
// // // //         >
// // // //           {loading ? "Submitting..." : "Submit Matrimony Post"}
// // // //         </button>
// // // //       </div>

// // // //       {/* Success/Error messages */}
// // // //       {success && <p className="text-green-600">Matrimony post created successfully!</p>}
// // // //       {errorMsg && <p className="text-red-600">{errorMsg}</p>}
// // // //     </form>
// // // //   );
// // // // }


// // 20092025
// "use client";

// import { useState } from "react";
// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { matrimonySchema } from "@/app/utils/zodSchemas";
// import { z } from "zod";
// import { createMatrimonyPost } from "@/app/actions";



// type MatrimonyFormData = z.infer<typeof matrimonySchema>;

// interface Props {
//   userName: string;
//   userEmail: string;
// }

// export function CreateMatrimonyForm({ userName, userEmail }: Props) {
//   const [loading, setLoading] = useState(false);
//   const [success, setSuccess] = useState(false);
//   const [errorMsg, setErrorMsg] = useState<string | null>(null);

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//     reset,
//   } = useForm<MatrimonyFormData>({
//     resolver: zodResolver(matrimonySchema),
//     defaultValues: {
//       fullName: userName,
//       gender: "MALE",
//       religion: "",
//       email:userEmail,
//       ethnicity: "",
//       caste: "",
//       age: 18,
//       district: "",
//       description: "",
//     },
//   });

//   // const onSubmit = async (data: MatrimonyFormData) => {
//   //   setLoading(true);
//   //   setErrorMsg(null);
//   //   setSuccess(false);

//   //   try {
//   //     const res = await createMatrimonyPost(data);
//   //     if (res.success) {
//   //       setSuccess(true);
//   //       reset({
//   //         fullName: userName,
//   //         gender: "MALE",
//   //         religion: "",
//   //         ethnicity: "",
//   //         caste: "",
//   //         age: new Date().getFullYear() - 18,
//   //         district: "",
//   //         description: "",
//   //       });
//   //     }
//   //   } catch (err: any) {
//   //     console.error(err);
//   //     setErrorMsg(err.message || "Something went wrong");
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };

// const onSubmit = async (data: MatrimonyFormData) => {
//   setLoading(true);
//   setErrorMsg(null);
//   setSuccess(false);

//   try {
//     const res = await createMatrimonyPost(data); // directly save
//     // const res = await createMatrimonyPost({
//     //   ...data,
//     //   email: userEmail, // <-- add this
//     // });
//     if (res.success) {
//       setSuccess(true);
//       reset({
//         fullName: userName,
//         gender: "MALE",
//         religion: "",
//         ethnicity: "",
//         caste: "",
//         age: 18,
//         email : userEmail,
//         heightFeet: 5,
//         heightInches: 6,
//         occupation: "",
//         district: "",
//         description: "",
//         isAnonymous: false, // reset default
//       });
//     }
//   } catch (err: any) {
//     console.error(err);
//     setErrorMsg(err.message || "Something went wrong");
//   } finally {
//     setLoading(false);
//   }
// };

//   // ✅ Common input styles for both light & dark mode
//   const inputClasses =
//     "mt-1 w-full rounded border px-3 py-2 " +
//     "bg-white text-gray-900 " +
//     "dark:bg-gray-800 dark:text-white dark:border-gray-600";

//   return (
//     <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//       {/* Email (read-only) */}
//       <div>
//         <label className="block text-sm font-medium">Email</label>
//         <input
//           type="email"
//            {...register("email")}
//           value={userEmail}
//           readOnly
//           className={`${inputClasses} cursor-not-allowed`}
//         />
//       </div>

//       {/* Full Name */}
//       <div>
//         <label className="block text-sm font-medium">Full Name (සම්පූර්ණ නම)</label>
//         <input {...register("fullName")} className={inputClasses} />
//         {errors.fullName && (
//           <p className="text-red-500 text-sm">{errors.fullName.message}</p>
//         )}
//       </div>

//       {/* Gender */}
//       <div>
//         <label className="block text-sm font-medium">Gender</label>
//         <select {...register("gender")} className={inputClasses}>
//           <option value="MALE">පුරුෂ / Male</option>
//           <option value="FEMALE">ස්ත්‍රී / Female</option>
//         </select>
//         {errors.gender && (
//           <p className="text-red-500 text-sm">{errors.gender.message}</p>
//         )}
//       </div>

//       {/* Religion */}
//       <div>
//         <label className="block text-sm font-medium">Religion (ආගම)</label>
//         <select {...register("religion")} className={inputClasses}>
//           <option value="Buddhism">බෞද්ධ / Buddhism</option>
//           <option value="Catholic">ක්‍රිස්තියානි / Catholic</option>
//           <option value="Islam">ඉස්ලාම් / Islam</option>
//           <option value="Hindu">හින්දු / Hindu</option>
//         </select>
//         {errors.religion && (
//           <p className="text-red-500 text-sm">{errors.religion.message}</p>
//         )}
//       </div>

//       {/* Ethnicity */}
//       <div>
//         <label className="block text-sm font-medium">Ethnicity</label>
//         <select {...register("ethnicity")} className={inputClasses}>
//           <option value="Sinhalese">සිංහල / Sinhalese</option>
//           <option value="Tamils">දෙමළ / Tamils</option>
//           <option value="Muslims">මුස්ලිම් / Muslims</option>
//           <option value="Burghers">බර්ගර් / Burghers</option>
//           <option value="Other">වෙනත් / Other</option>
//         </select>
//         {errors.ethnicity && (
//           <p className="text-red-500 text-sm">{errors.ethnicity.message}</p>
//         )}
//       </div>

//       {/* Caste */}
//       <div>
//         <label className="block text-sm font-medium">Caste (optional)</label>
//         <select {...register("caste")} className={inputClasses}>
//           <option value="Bathgama">බත්ගම / Bathgama</option>
//           <option value="Choliya">චෝලිය / Choliya</option>
//           <option value="ColomboChetti">කොලඹ හෙට්ටි / Colombo Chetti</option>
//           <option value="Dewa">දේව / Dewa</option>
//           <option value="Durawa">දුරාව / Durawa</option>
//           <option value="Govigama">ගොවිගම / Govigama</option>
//           <option value="Hunu">හුණු / Hunu</option>
//           <option value="Karava">කරාව / Karava</option>
//           <option value="Kubal">කුඹල් / Kubal</option>
//           <option value="Nekath">නැකැත් / Nekath</option>
//           <option value="Oli">ඔලි / Oli</option>
//           <option value="Panna">පන්න / Panna</option>
//           <option value="Radala">රදල / Radala</option>
//           <option value="Rajaka">රජක / Rajaka</option>
//           <option value="Salagama">සලාගම / Salagama</option>
//           <option value="Vishwa">විශ්ව / Vishwa</option>
//           <option value="Other">වෙනත් / Other</option>
//         </select>
//         {errors.caste && (
//           <p className="text-red-500 text-sm">{errors.caste.message}</p>
//         )}
//       </div>

//       {/* Age */}
//       {/* <div>
//         <label className="block text-sm font-medium">Age</label>
//         <input
//           type="number"
//           {...register("age", { valueAsNumber: true })}
//           className={inputClasses}
//           min={18}
//         />
//         {errors.age && (
//           <p className="text-red-500 text-sm">{errors.age.message}</p>
//         )}
//       </div> */}

//       {/* Birth Year
//       <div>
//         <label className="block text-sm font-medium">Birth Year</label>
//         <select
//           {...register("age", { valueAsNumber: true })}
//           className={inputClasses}
//         >
//           <option value="">Select Year</option>
//           {Array.from({ length: 100 }, (_, i) => {
//             const year = new Date().getFullYear() - i;
//             return (
//               <option key={year} value={year}>
//                 {year}
//               </option>
//             );
//           })}
//         </select>
//         {errors.age && (
//           <p className="text-red-500 text-sm">{errors.age.message}</p>
//         )}
//       </div> */}

// {/* Birth Year */}
// <div>
//   <label className="block text-sm font-medium">Birth Year (උපන් වර්ෂය)</label>
//   <select
//     {...register("age", { valueAsNumber: true })}
//     className={inputClasses}
//   >
//     <option value="">Select Birth Year</option>
//     {Array.from({ length: 63 }, (_, i) => {
//       const year = new Date().getFullYear() - 18 - i; 
//       // start from (currentYear - 18) down to (currentYear - 80)
//       return (
//         <option key={year} value={year}>
//           {year}
//         </option>
//       );
//     })}
//   </select>
//   {errors.age && (
//     <p className="text-red-500 text-sm">{errors.age.message}</p>
//   )}
// </div>



//       {/* District */}
//       <div>
//         <label className="block text-sm font-medium">District</label>
//         <select {...register("district")} className={inputClasses}>
//           <option value="Colombo">කොළඹ / Colombo</option>
//           <option value="Gampaha">ගම්පහ / Gampaha</option>
//           <option value="Kalutara">කළුතර / Kalutara</option>
//           <option value="Kandy">මහනුවර / Kandy</option>
//           <option value="Matale">මාතලේ / Matale</option>
//           <option value="Nuwara Eliya">නුවරඑළිය / Nuwara Eliya</option>
//           <option value="Galle">ගාල්ල / Galle</option>
//           <option value="Matara">මාතර / Matara</option>
//           <option value="Hambantota">හම්බන්තොට / Hambantota</option>
//           <option value="Jaffna">යාපනය / Jaffna</option>
//           <option value="Kilinochchi">කිලිනොච්චි / Kilinochchi</option>
//           <option value="Mannar">මන්නාරම / Mannar</option>
//           <option value="Mullaitivu">මුලතිව් / Mullaitivu</option>
//           <option value="Vavuniya">වවුනියාව / Vavuniya</option>
//           <option value="Trincomalee">ත්‍රිකුණාමලය / Trincomalee</option>
//           <option value="Batticaloa">මඩකලපුව / Batticaloa</option>
//           <option value="Ampara">අම්පාර / Ampara</option>
//           <option value="Kurunegala">කුරුණෑගල / Kurunegala</option>
//           <option value="Puttalam">පුත්තලම / Puttalam</option>
//           <option value="Anuradhapura">අනුරාධපුරය / Anuradhapura</option>
//           <option value="Polonnaruwa">පොළොන්නරුව / Polonnaruwa</option>
//           <option value="Badulla">බදුල්ල / Badulla</option>
//           <option value="Monaragala">මොණරාගල / Monaragala</option>
//           <option value="Ratnapura">රත්නපුර / Ratnapura</option>
//           <option value="Kegalle">කෑගල්ල / Kegalle</option>
//         </select>
//         {errors.district && (
//           <p className="text-red-500 text-sm">{errors.district.message}</p>
//         )}
//       </div>

//       {/* Height */}
//         <div>
//           <label className="block text-sm font-medium">Height</label>
//           <div className="flex gap-2">
//             <input
//               type="number"
//               {...register("heightFeet", { valueAsNumber: true })}
//               className={`${inputClasses} w-1/2`}
//               min={3}
//               max={8}
//               placeholder="Feet:5"
//             />
//             <input
//               type="number"
//               {...register("heightInches", { valueAsNumber: true })}
//               className={`${inputClasses} w-1/2`}
//               min={0}
//               max={11}
//               placeholder="Inches:8"
//             />
//           </div>
//           {(errors.heightFeet || errors.heightInches) && (
//             <p className="text-red-500 text-sm">
//               {errors.heightFeet?.message || errors.heightInches?.message}
//             </p>
//           )}
//         </div>

//         {/* Occupation */}
//         <div>
//           <label className="block text-sm font-medium">Occupation (රැකියාව) </label>
//           <input {...register("occupation")} className={inputClasses} />
//           {errors.occupation && (
//             <p className="text-red-500 text-sm">{errors.occupation.message}</p>
//           )}
//         </div>

//         {/* Phone Number (Optional) */}
//         <div>
//           <label className="block text-sm font-medium">Phone Number (Optional)</label>
//           <input
//             type="tel"
//             {...register("phone")}
//             className={inputClasses}
//             placeholder="07XXXXXXXX"
//           />
//           {errors.phone && <p className="text-red-500 text-sm">{errors.phone.message}</p>}
//         </div>

//         {/* Anonymous Posting
//         <div className="flex items-center">
//           <input
//             type="checkbox"
//             {...register("isAnonymous")}
//             className="mr-2"
//           />
//           <label className="text-sm font-medium">
//             Post Anonymously (Hide my email & phone)(නිර්නාමිකව පළකරන්න) 
//           </label>
//         </div> */}


// {/* Anonymous Posting */}
// <div className="flex items-center">
//   <label className="inline-flex items-center cursor-pointer">
//     <input
//       type="checkbox"
//       {...register("isAnonymous")}
//       className="sr-only peer"
//     />

//     {/* Track */}
//     <div className="relative w-11 h-6 bg-gray-300 rounded-full transition-colors duration-300 peer-checked:bg-green-500">
//       {/* Knob inside track */}
//       <span className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-md transition-transform duration-300 peer-checked:translate-x-5"></span>
//     </div>

//     {/* Label */}
//     <span className="ml-3 text-sm font-medium">
//       Post Anonymously (Hide my email & phone) (නිර්නාමිකව පළකරන්න)
//     </span>
//   </label>
// </div>

//       {/* Description */}
//       <div>
//         <label className="block text-sm font-medium">Description (සම්පූර්ණ විස්තරය) </label>
//         <textarea
//           {...register("description")}
//           className={`${inputClasses} resize-none`}
//           rows={5}
//         />
//         {errors.description && (
//           <p className="text-red-500 text-sm">{errors.description.message}</p>
//         )}
//       </div>

//       {/* Submit */}
//       <div>
//         <button
//           type="submit"
//           disabled={loading}
//           className="bg-yellow-400 text-black px-4 py-2 rounded hover:bg-yellow-500 disabled:opacity-50"
//         >
//           {loading ? "Submitting..." : "Publish / පළකරන්න"}
//         </button>
//       </div>

//       {/* Success/Error messages */}
//       {success && (
//         <p className="text-green-600">
//           Created successfully!
//         </p>
//       )}
//       {errorMsg && <p className="text-red-600">{errorMsg}</p>}
//     </form>
//   );
// }
