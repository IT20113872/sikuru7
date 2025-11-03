"use client";

import { useState } from "react";

type Filters = {
  gender?: string;
  religion?: string;
  ethnicity?: string;
  caste?: string;
  minAge?: string;
  maxAge?: string;
  district?: string;
  refId?: string;
};

type Props = {
  onFilter: (filters: Filters) => void;
  initialFilters?: Filters;
};

export default function MatrimonyFilters({ onFilter, initialFilters }: Props) {
  const [filters, setFilters] = useState<Filters>(initialFilters || {});

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const applyFilters = () => {
    let parsedFilters = { ...filters };

    if (filters.minAge && filters.minAge.includes("-")) {
      const [min, max] = filters.minAge.split("-").map(Number);
      parsedFilters.minAge = min.toString();
      parsedFilters.maxAge = max.toString();
    }

    onFilter(parsedFilters);
  };

  const resetFilters = () => {
    setFilters({});
    onFilter({});
  };

  const currentYear = new Date().getFullYear();
  const ageRanges: string[] = [];
  for (let year = currentYear - 18; year >= currentYear - 80; year -= 4) {
    const start = year - 3;
    ageRanges.push(`${start}-${year}`);
  }

  return (
    <div className="w-full bg-white dark:bg-gray-900 p-4 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 mb-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Gender */}
        <select
          name="gender"
          value={filters.gender || ""}
          onChange={handleChange}
          className="w-full border-gray-300 dark:border-gray-600 rounded-lg p-2 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-150"
        >
          <option value="">ස්ත්‍රී/පුරුෂ: ඕනෑම</option>
          <option value="FEMALE">ස්ත්‍රී / FEMALE</option>
          <option value="MALE">පුරුෂ / MALE</option>
        </select>

        {/* Religion */}
        <select
          name="religion"
          value={filters.religion || ""}
          onChange={handleChange}
          className="w-full border-gray-300 dark:border-gray-600 rounded-lg p-2 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-150"
        >
          <option value="">ආගම: ඕනෑම</option>
          <option value="Buddhism">බෞද්ධ / Buddhism</option>
          <option value="Catholic">ක්‍රිස්තියානි / Catholic</option>
          <option value="Islam">ඉස්ලාම් / Islam</option>
          <option value="Hindu">හින්දු / Hindu</option>
        </select>

        {/* Ethnicity */}
        <select
          name="ethnicity"
          value={filters.ethnicity || ""}
          onChange={handleChange}
          className="w-full border-gray-300 dark:border-gray-600 rounded-lg p-2 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-150"
        >
          <option value="">ජාතිය: ඕනෑම</option>
          <option value="Sinhalese">සිංහල / Sinhalese</option>
          <option value="Tamils">දෙමළ / Tamils</option>
          <option value="Muslims">මුස්ලිම් / Muslims</option>
          <option value="Burghers">බර්ගර් / Burghers</option>
          <option value="Other">වෙනත් / Other</option>
        </select>

        {/* Caste */}
        <select
          name="caste"
          value={filters.caste || ""}
          onChange={handleChange}
          className="w-full border-gray-300 dark:border-gray-600 rounded-lg p-2 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-150"
        >
          <option value="">කුලය: ඕනෑම</option>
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

        {/* Age Range */}
        <select
          name="minAge"
          value={filters.minAge || ""}
          onChange={handleChange}
          className="w-full border-gray-300 dark:border-gray-600 rounded-lg p-2 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-150"
        >
          <option value="">උපන් වර්ෂය: ඕනෑම</option>
          {ageRanges.map((range) => (
            <option key={range} value={range}>
              {range}
            </option>
          ))}
        </select>

        {/* District */}
        <select
          name="district"
          value={filters.district || ""}
          onChange={handleChange}
          className="w-full border-gray-300 dark:border-gray-600 rounded-lg p-2 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-150"
        >
          <option value="">දිස්ත්‍රික්කය: ඕනෑම</option>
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

        {/* Ref Number */}
        <input
          type="text"
          name="refId"
          placeholder="Ref / අංකය"
          value={filters.refId || ""}
          onChange={handleChange}
          className="w-full border-gray-300 dark:border-gray-600 rounded-lg p-2 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-150"
        />
      </div>

      <div className="flex gap-3 mt-4">
        <button
          onClick={applyFilters}
          className="flex-1 py-2 px-3 bg-yellow-400 text-yellow-900 font-medium rounded-lg shadow-sm hover:bg-yellow-300 transition-colors duration-150 ease-in-out transform hover:scale-102"
        >
          Search
        </button>
        <button
          onClick={resetFilters}
          className="flex-1 py-2 px-3 bg-gray-300 dark:bg-gray-700 text-gray-800 dark:text-gray-200 font-medium rounded-lg shadow-sm hover:bg-gray-400 dark:hover:bg-gray-600 transition-colors duration-150 ease-in-out transform hover:scale-102"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
// "use client";

// import { useState } from "react";

// type Filters = {
//   gender?: string;
//   religion?: string;
//   ethnicity?: string;
//   caste?: string;
//   minAge?: string;
//   maxAge?: string;
//   district?: string;
//   refId?: string;
// };

// type Props = {
//   onFilter: (filters: Filters) => void;
//   initialFilters?: Filters;
// };

// export default function MatrimonyFilters({ onFilter, initialFilters }: Props) {
//   const [filters, setFilters] = useState<Filters>(initialFilters || {});

//   const handleChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
//     setFilters({ ...filters, [e.target.name]: e.target.value });
//   };

//   const applyFilters = () => {
//     let parsedFilters = { ...filters };

//     if (filters.minAge && filters.minAge.includes("-")) {
//       const [min, max] = filters.minAge.split("-").map(Number);
//       parsedFilters.minAge = min.toString();
//       parsedFilters.maxAge = max.toString();
//     }

//     onFilter(parsedFilters);
//   };

//   const resetFilters = () => {
//     setFilters({});
//     onFilter({});
//   };

//   const currentYear = new Date().getFullYear();
//   const ageRanges: string[] = [];
//   for (let year = currentYear - 18; year >= currentYear - 80; year -= 4) {
//     const start = year - 3;
//     ageRanges.push(`${start}-${year}`);
//   }

//   return (
//     <div className="w-full bg-white dark:bg-gray-900 p-4 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 mb-6">
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
//         {/* Gender */}
//         <select
//           name="gender"
//           value={filters.gender || ""}
//           onChange={handleChange}
//           className="w-full border-gray-300 dark:border-gray-600 rounded-lg p-2 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-150"
//         >
//           <option value="">ස්ත්‍රී/පුරුෂ: ඕනෑම</option>
//           <option value="FEMALE">ස්ත්‍රී / FEMALE</option>
//           <option value="MALE">පුරුෂ / MALE</option>
//         </select>

//         {/* Religion */}
//         <select
//           name="religion"
//           value={filters.religion || ""}
//           onChange={handleChange}
//           className="w-full border-gray-300 dark:border-gray-600 rounded-lg p-2 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-150"
//         >
//           <option value="">ආගම: ඕනෑම</option>
//           <option value="Buddhism">බෞද්ධ / Buddhism</option>
//           <option value="Catholic">ක්‍රිස්තියානි / Catholic</option>
//           <option value="Islam">ඉස්ලාම් / Islam</option>
//           <option value="Hindu">හින්දු / Hindu</option>
//         </select>

//         {/* Ethnicity */}
//         <select
//           name="ethnicity"
//           value={filters.ethnicity || ""}
//           onChange={handleChange}
//           className="w-full border-gray-300 dark:border-gray-600 rounded-lg p-2 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-150"
//         >
//           <option value="">ජාතිය: ඕනෑම</option>
//           <option value="Sinhalese">සිංහල / Sinhalese</option>
//           <option value="Tamils">දෙමළ / Tamils</option>
//           <option value="Muslims">මුස්ලිම් / Muslims</option>
//           <option value="Burghers">බර්ගර් / Burghers</option>
//           <option value="Other">වෙනත් / Other</option>
//         </select>

//         {/* Caste */}
//         <select
//           name="caste"
//           value={filters.caste || ""}
//           onChange={handleChange}
//           className="w-full border-gray-300 dark:border-gray-600 rounded-lg p-2 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-150"
//         >
//           <option value="">කුලය: ඕනෑම</option>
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

//         {/* Age Range */}
//         <select
//           name="minAge"
//           value={filters.minAge || ""}
//           onChange={handleChange}
//           className="w-full border-gray-300 dark:border-gray-600 rounded-lg p-2 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-150"
//         >
//           <option value="">උපන් වර්ෂය: ඕනෑම</option>
//           {ageRanges.map((range) => (
//             <option key={range} value={range}>
//               {range}
//             </option>
//           ))}
//         </select>

//         {/* District */}
//         <select
//           name="district"
//           value={filters.district || ""}
//           onChange={handleChange}
//           className="w-full border-gray-300 dark:border-gray-600 rounded-lg p-2 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-150"
//         >
//           <option value="">දිස්ත්‍රික්කය: ඕනෑම</option>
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

//         {/* Ref Number */}
//         <input
//           type="text"
//           name="refId"
//           placeholder="Ref / අංකය"
//           value={filters.refId || ""}
//           onChange={handleChange}
//           className="w-full border-gray-300 dark:border-gray-600 rounded-lg p-2 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-150"
//         />
//       </div>

//       {/* Buttons */}
//       <div className="flex gap-3 mt-4">
//         <button
//           onClick={applyFilters}
//           className="flex-1 py-2 px-3 bg-yellow-400 text-yellow-900 font-medium rounded-lg shadow-sm hover:bg-yellow-300 transition-colors duration-150 ease-in-out transform hover:scale-102"
//         >
//           Search
//         </button>
//         <button
//           onClick={resetFilters}
//           className="flex-1 py-2 px-3 bg-gray-300 dark:bg-gray-700 text-gray-800 dark:text-gray-200 font-medium rounded-lg shadow-sm hover:bg-gray-400 dark:hover:bg-gray-600 transition-colors duration-150 ease-in-out transform hover:scale-102"
//         >
//           Reset
//         </button>
//       </div>
//     </div>
//   );
// }

// // "use client";

// // import { useState } from "react";

// // type Filters = {
// //   gender?: string;
// //   religion?: string;
// //   ethnicity?: string;
// //   caste?: string;
// //   minAge?: string;
// //   maxAge?: string;
// //   district?: string;
// //   refId?: string;
// // };

// // type Props = {
// //   onFilter: (filters: Filters) => void;
// //   initialFilters?: Filters;
// // };

// // export default function MatrimonyFilters({ onFilter, initialFilters }: Props) {
// //   const [filters, setFilters] = useState<Filters>(initialFilters || {});

// //   const handleChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
// //     setFilters({ ...filters, [e.target.name]: e.target.value });
// //   };

// //   const applyFilters = () => {
// //     let parsedFilters = { ...filters };

// //     // Parse minAge-maxAge range string
// //     if (filters.minAge && filters.minAge.includes("-")) {
// //       const [min, max] = filters.minAge.split("-").map(Number);
// //       parsedFilters.minAge = min.toString();
// //       parsedFilters.maxAge = max.toString();
// //     }

// //     onFilter(parsedFilters);
// //   };

// //   const resetFilters = () => {
// //     setFilters({});
// //     onFilter({});
// //   };

// //   // Generate dynamic 4-year birth year ranges (from 18 to 80 years old)
// //   const currentYear = new Date().getFullYear();
// //   const ageRanges: string[] = [];
// //   for (let year = currentYear - 18; year >= currentYear - 80; year -= 4) {
// //     const start = year - 3;
// //     ageRanges.push(`${start}-${year}`);
// //   }

// //   return (
// //     <div className="w-full bg-white dark:bg-gray-900 p-6 rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-700 mb-8">
// //       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

// //         {/* Gender */}
// //         <select
// //           name="gender"
// //           value={filters.gender || ""}
// //           onChange={handleChange}
// //           className="w-full border-gray-300 dark:border-gray-600 rounded-xl p-3 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
// //         >
// //           <option value="">ස්ත්‍රී/පුරුෂ: ඕනෑම</option>
// //           <option value="FEMALE">ස්ත්‍රී / FEMALE</option>
// //           <option value="MALE">පුරුෂ / MALE</option>
// //         </select>

// //         {/* Religion */}
// //         <select
// //           name="religion"
// //           value={filters.religion || ""}
// //           onChange={handleChange}
// //           className="w-full border-gray-300 dark:border-gray-600 rounded-xl p-3 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
// //         >
// //           <option value="">ආගම: ඕනෑම</option>
// //           <option value="Buddhism">බෞද්ධ / Buddhism</option>
// //           <option value="Catholic">ක්‍රිස්තියානි / Catholic</option>
// //           <option value="Islam">ඉස්ලාම් / Islam</option>
// //           <option value="Hindu">හින්දු / Hindu</option>
// //         </select>

// //         {/* Ethnicity */}
// //         <select
// //           name="ethnicity"
// //           value={filters.ethnicity || ""}
// //           onChange={handleChange}
// //           className="w-full border-gray-300 dark:border-gray-600 rounded-xl p-3 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
// //         >
// //           <option value="">ජාතිය: ඕනෑම</option>
// //           <option value="Sinhalese">සිංහල / Sinhalese</option>
// //           <option value="Tamils">දෙමළ / Tamils</option>
// //           <option value="Muslims">මුස්ලිම් / Muslims</option>
// //           <option value="Burghers">බර්ගර් / Burghers</option>
// //           <option value="Other">වෙනත් / Other</option>
// //         </select>

// //         {/* Caste */}
// //         <select
// //           name="caste"
// //           value={filters.caste || ""}
// //           onChange={handleChange}
// //           className="w-full border-gray-300 dark:border-gray-600 rounded-xl p-3 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
// //         >
// //           <option value="">කුලය: ඕනෑම</option>
// //           <option value="Bathgama">බත්ගම / Bathgama</option>
// //           <option value="Choliya">චෝලිය / Choliya</option>
// //           <option value="ColomboChetti">කොලඹ හෙට්ටි / Colombo Chetti</option>
// //           <option value="Dewa">දේව / Dewa</option>
// //           <option value="Durawa">දුරාව / Durawa</option>
// //           <option value="Govigama">ගොවිගම / Govigama</option>
// //           <option value="Hunu">හුණු / Hunu</option>
// //           <option value="Karava">කරාව / Karava</option>
// //           <option value="Kubal">කුඹල් / Kubal</option>
// //           <option value="Nekath">නැකැත් / Nekath</option>
// //           <option value="Oli">ඔලි / Oli</option>
// //           <option value="Panna">පන්න / Panna</option>
// //           <option value="Radala">රදල / Radala</option>
// //           <option value="Rajaka">රජක / Rajaka</option>
// //           <option value="Salagama">සලාගම / Salagama</option>
// //           <option value="Vishwa">විශ්ව / Vishwa</option>
// //           <option value="Other">වෙනත් / Other</option>
// //         </select>

// //         {/* Age Range */}
// //         <select
// //           name="minAge"
// //           value={filters.minAge || ""}
// //           onChange={handleChange}
// //           className="w-full border-gray-300 dark:border-gray-600 rounded-xl p-3 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
// //         >
// //           <option value="">උපන් වර්ෂය: ඕනෑම</option>
// //           {ageRanges.map((range) => (
// //             <option key={range} value={range}>
// //               {range}
// //             </option>
// //           ))}
// //         </select>

// //         {/* District */}
// // {/* District + Ref Number Row */}
// // <div className="w-full border-gray-300 dark:border-gray-600 rounded-xl p-3 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200">
// //   {/* District */}
// //   <select
// //     name="district"
// //     value={filters.district || ""}
// //     onChange={handleChange}
// //     className="w-full border-gray-300 dark:border-gray-600 rounded-xl p-3 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
// //   >

// //           <option value="">දිස්ත්‍රික්කය: ඕනෑම</option>
// //           <option value="Colombo">කොළඹ / Colombo</option>
// //           <option value="Gampaha">ගම්පහ / Gampaha</option>
// //           <option value="Kalutara">කළුතර / Kalutara</option>
// //           <option value="Kandy">මහනුවර / Kandy</option>
// //           <option value="Matale">මාතලේ / Matale</option>
// //           <option value="Nuwara Eliya">නුවරඑළිය / Nuwara Eliya</option>
// //           <option value="Galle">ගාල්ල / Galle</option>
// //           <option value="Matara">මාතර / Matara</option>
// //           <option value="Hambantota">හම්බන්තොට / Hambantota</option>
// //           <option value="Jaffna">යාපනය / Jaffna</option>
// //           <option value="Kilinochchi">කිලිනොච්චි / Kilinochchi</option>
// //           <option value="Mannar">මන්නාරම / Mannar</option>
// //           <option value="Mullaitivu">මුලතිව් / Mullaitivu</option>
// //           <option value="Vavuniya">වවුනියාව / Vavuniya</option>
// //           <option value="Trincomalee">ත්‍රිකුණාමලය / Trincomalee</option>
// //           <option value="Batticaloa">මඩකලපුව / Batticaloa</option>
// //           <option value="Ampara">අම්පාර / Ampara</option>
// //           <option value="Kurunegala">කුරුණෑගල / Kurunegala</option>
// //           <option value="Puttalam">පුත්තලම / Puttalam</option>
// //           <option value="Anuradhapura">අනුරාධපුරය / Anuradhapura</option>
// //           <option value="Polonnaruwa">පොළොන්නරුව / Polonnaruwa</option>
// //           <option value="Badulla">බදුල්ල / Badulla</option>
// //           <option value="Monaragala">මොණරාගල / Monaragala</option>
// //           <option value="Ratnapura">රත්නපුර / Ratnapura</option>
// //           <option value="Kegalle">කෑගල්ල / Kegalle</option>
// //         </select>
// //       </div>

// //       {/* Ref Number */}
// //         {/* <input
// //           type="text"
// //           name="refNumber"
// //           placeholder="Ref Number / අංකය"
// //           value={filters.refId || ""}
// //           onChange={handleChange}
// //           className="w-full border-gray-300 dark:border-gray-600 rounded-xl p-3 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
// //         /> */}
// // {/* <div className="flex justify-end mt-4">
// //   <input
// //     type="text"
// //     name="refId"
// //     placeholder="Ref Number / අංකය"
// //     value={filters.refId || ""}
// //     onChange={handleChange}
// //     className="w-1/3 border-gray-300 dark:border-gray-600 rounded-xl p-2 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 text-sm"
// //   />
// // </div> */}


// //   {/* Ref Number */}
// //   <input
// //     type="text"
// //     name="refId"
// //     placeholder="Ref / අංකය"
// //     value={filters.refId || ""}
// //     onChange={handleChange}
// //     className="w-full border-gray-300 dark:border-gray-600 rounded-xl p-3 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
// //   />
// // </div>

// //       {/* Buttons */}
// //       <div className="flex gap-4 mt-8">
// //         <button
// //           onClick={applyFilters}
// //           className="flex-1 py-3 px-4 bg-yellow-400 text-yellow-900 font-semibold rounded-xl shadow-md hover:bg-yellow-300 transition-colors duration-200 ease-in-out transform hover:scale-105"
// //         >
// //           Search
// //         </button>
// //         <button
// //           onClick={resetFilters}
// //           className="flex-1 py-3 px-4 bg-gray-300 dark:bg-gray-700 text-gray-800 dark:text-gray-200 font-semibold rounded-xl shadow-md hover:bg-gray-400 dark:hover:bg-gray-600 transition-colors duration-200 ease-in-out transform hover:scale-105"
// //         >
// //           Reset
// //         </button>
// //       </div>
// //     </div>
// //   );
// // }


// // // // "use client";

// // // // import { useState } from "react";

// // // // type Filters = {
// // // //   gender?: string;
// // // //   district?: string;
// // // //   minAge?: string;
// // // //   maxAge?: string;
// // // //   religion?: string;
// // // // };

// // // // type Props = {
// // // //   onFilter: (filters: Filters) => void;
// // // //   initialFilters?: Filters;
// // // // };

// // // // export default function MatrimonyFilters({ onFilter, initialFilters }: Props) {
// // // //   const [filters, setFilters] = useState<Filters>(initialFilters || {});

// // // //   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
// // // //     setFilters({ ...filters, [e.target.name]: e.target.value });
// // // //   };

// // // //   const applyFilters = () => {
// // // //     onFilter(filters);
// // // //   };

// // // //   const resetFilters = () => {
// // // //     setFilters({});
// // // //     onFilter({});
// // // //   };

// // // //   return (
// // // //     <div className="flex flex-wrap gap-4 p-4 bg-card rounded-xl shadow-md">
// // // //       <select name="gender" value={filters.gender || ""} onChange={handleChange} className="border px-2 py-1 rounded">
// // // //         <option value="">Gender</option>
// // // //         <option value="MALE">Male</option>
// // // //         <option value="FEMALE">Female</option>
// // // //         <option value="OTHER">Other</option>
// // // //       </select>

// // // //       <input
// // // //         type="text"
// // // //         name="district"
// // // //         value={filters.district || ""}
// // // //         onChange={handleChange}
// // // //         placeholder="District"
// // // //         className="border px-2 py-1 rounded"
// // // //       />

// // // //       <input
// // // //         type="number"
// // // //         name="minAge"
// // // //         value={filters.minAge || ""}
// // // //         onChange={handleChange}
// // // //         placeholder="Min Age"
// // // //         className="border px-2 py-1 rounded w-20"
// // // //       />

// // // //       <input
// // // //         type="number"
// // // //         name="maxAge"
// // // //         value={filters.maxAge || ""}
// // // //         onChange={handleChange}
// // // //         placeholder="Max Age"
// // // //         className="border px-2 py-1 rounded w-20"
// // // //       />

// // // //       <input
// // // //         type="text"
// // // //         name="religion"
// // // //         value={filters.religion || ""}
// // // //         onChange={handleChange}
// // // //         placeholder="Religion"
// // // //         className="border px-2 py-1 rounded"
// // // //       />

// // // //       <button onClick={applyFilters} className="px-4 py-1 bg-primary text-white rounded">Apply</button>
// // // //       <button onClick={resetFilters} className="px-4 py-1 bg-muted text-white rounded">Reset</button>
// // // //     </div>
// // // //   );
// // // // }

// // // // "use client";

// // // // import { useState } from "react";

// // // // type Filters = {
// // // //   gender?: string;
// // // //   religion?: string;
// // // //   ethnicity?: string;
// // // //   caste?: string;
// // // //   ageRange?: string;
// // // //   district?: string;
// // // // };

// // // // type Props = {
// // // //   onFilter: (filters: Filters) => void;
// // // //   initialFilters?: Filters;
// // // // };

// // // // export default function MatrimonyFilters({ onFilter, initialFilters }: Props) {
// // // //   const [filters, setFilters] = useState<Filters>(initialFilters || {});

// // // //   const handleChange = (
// // // //     e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>
// // // //   ) => {
// // // //     setFilters({ ...filters, [e.target.name]: e.target.value });
// // // //   };

// // // //   const applyFilters = () => {
// // // //     onFilter(filters);
// // // //   };

// // // //   const resetFilters = () => {
// // // //     setFilters({});
// // // //     onFilter({});
// // // //   };

// // // //   return (
// // // //     <div className="flex flex-wrap gap-4 p-4 bg-card rounded-xl shadow-md">
// // // //       {/* Gender - ස්ත්‍රී/පුරුෂ */}
// // // //       <select
// // // //         name="gender"
// // // //         value={filters.gender || ""}
// // // //         onChange={handleChange}
// // // //         className="border px-2 py-1 rounded"
// // // //       >
// // // //         <option value="">ස්ත්‍රී/පුරුෂ: ඕනෑම</option>
// // // //         <option value="FEMALE">ස්ත්‍රී</option>
// // // //         <option value="MALE">පුරුෂ</option>
// // // //       </select>

// // // //       {/* Religion - ආගම */}
// // // //       <select
// // // //         name="religion"
// // // //         value={filters.religion || ""}
// // // //         onChange={handleChange}
// // // //         className="border px-2 py-1 rounded"
// // // //       >
// // // //         <option value="">ආගම: ඕනෑම</option>
// // // //         <option value="බෞද්ධ">බෞද්ධ</option>
// // // //         <option value="ක්‍රිස්තියානි">ක්‍රිස්තියානි</option>
// // // //         <option value="ඉස්ලාම්">ඉස්ලාම්</option>
// // // //         <option value="හින්දු">හින්දු</option>
// // // //       </select>

// // // //       {/* Ethnicity - ජාතිය */}
// // // //       <select
// // // //         name="ethnicity"
// // // //         value={filters.ethnicity || ""}
// // // //         onChange={handleChange}
// // // //         className="border px-2 py-1 rounded"
// // // //       >
// // // //         <option value="">ජාතිය: ඕනෑම</option>
// // // //         <option value="සිංහල">සිංහල</option>
// // // //         <option value="දෙමළ">දෙමළ</option>
// // // //         <option value="මුස්ලිම්">මුස්ලිම්</option>
// // // //         <option value="බර්ගර්">බර්ගර්</option>
// // // //       </select>

// // // //       {/* Caste - කුලය */}
// // // //       <select
// // // //         name="caste"
// // // //         value={filters.caste || ""}
// // // //         onChange={handleChange}
// // // //         className="border px-2 py-1 rounded"
// // // //       >
// // // //         <option value="">කුලය: ඕනෑම</option>
// // // //         <option value="බත්ගම">බත්ගම</option>
// // // //         <option value="චෝලිය">චෝලිය</option>
// // // //         <option value="කොලඹ හෙට්ටි">කොලඹ හෙට්ටි</option>
// // // //         <option value="දේව">දේව</option>
// // // //         <option value="දුරාව">දුරාව</option>
// // // //         <option value="ගොවිගම">ගොවිගම</option>
// // // //         <option value="හුණු">හුණු</option>
// // // //         <option value="කරාව">කරාව</option>
// // // //         <option value="කුඹල්">කුඹල්</option>
// // // //         <option value="නැකැත්">නැකැත්</option>
// // // //         <option value="ඔලි">ඔලි</option>
// // // //         <option value="පන්න">පන්න</option>
// // // //         <option value="රදළ">රදළ</option>
// // // //         <option value="රජක">රජක</option>
// // // //         <option value="සලාගම">සලාගම</option>
// // // //         <option value="විශ්ව">විශ්ව</option>
// // // //         <option value="වෙනත්">වෙනත්</option>
// // // //       </select>

// // // //       {/* Age - වයස */}
// // // //       <select
// // // //         name="ageRange"
// // // //         value={filters.ageRange || ""}
// // // //         onChange={handleChange}
// // // //         className="border px-2 py-1 rounded"
// // // //       >
// // // //         <option value="">වයස: ඕනෑම</option>
// // // //         <option value="16-20">16-20</option>
// // // //         <option value="21-25">21-25</option>
// // // //         <option value="26-30">26-30</option>
// // // //         <option value="31-35">31-35</option>
// // // //         <option value="36-40">36-40</option>
// // // //         <option value="41-45">41-45</option>
// // // //         <option value="46-50">46-50</option>
// // // //         <option value="51-55">51-55</option>
// // // //         <option value="56-60">56-60</option>
// // // //       </select>

// // // //       {/* District - දිස්ත්‍රික්කය */}
// // // //       <select
// // // //         name="district"
// // // //         value={filters.district || ""}
// // // //         onChange={handleChange}
// // // //         className="border px-2 py-1 rounded"
// // // //       >
// // // //         <option value="">දිස්ත්‍රික්කය: ඕනෑම</option>
// // // //         <option value="මාතර">මාතර</option>
// // // //         <option value="ගාල්ල">ගාල්ල</option>
// // // //         <option value="කොළඹ">කොළඹ</option>
// // // //         <option value="කළුතර">කළුතර</option>
// // // //         <option value="ගම්පහ">ගම්පහ</option>
// // // //         <option value="හම්බන්තොට">හම්බන්තොට</option>
// // // //         <option value="කෑගල්ල">කෑගල්ල</option>
// // // //         <option value="නුවරඑළිය">නුවරඑළිය</option>
// // // //         <option value="මොණරාගල">මොණරාගල</option>
// // // //         <option value="බදුල්ල">බදුල්ල</option>
// // // //         <option value="අනුරාධපුර">අනුරාධපුර</option>
// // // //         <option value="පොළොන්නරුව">පොළොන්නරුව</option>
// // // //         <option value="ත්‍රිකුණාමලය">ත්‍රිකුණාමලය</option>
// // // //         <option value="පුත්තලම">පුත්තලම</option>
// // // //         <option value="යාපනය">යාපනය</option>
// // // //         <option value="රත්නපුර">රත්නපුර</option>
// // // //         <option value="අම්පාර">අම්පාර</option>
// // // //         <option value="කුරුණෑගල">කුරුණෑගල</option>
// // // //         <option value="මඩකලපුව">මඩකලපුව</option>
// // // //         <option value="මාතලේ">මාතලේ</option>
// // // //         <option value="මහනුවර">මහනුවර</option>
// // // //         <option value="වවුනියාව">වවුනියාව</option>
// // // //         <option value="මුලතිව්">මුලතිව්</option>
// // // //         <option value="කිළිනොච්චිය">කිළිනොච්චිය</option>
// // // //         <option value="මන්නාරම">මන්නාරම</option>
// // // //       </select>

// // // //       <button
// // // //         onClick={applyFilters}
// // // //         className="px-4 py-1 bg-primary text-white rounded"
// // // //       >
// // // //         Apply
// // // //       </button>
// // // //       <button
// // // //         onClick={resetFilters}
// // // //         className="px-4 py-1 bg-black text-white rounded"
// // // //       >
// // // //         Reset
// // // //       </button>
// // // //     </div>
// // // //   );
// // // // }


// // // // "use client";

// // // // import { useState } from "react";

// // // // type Filters = {
// // // //   gender?: string;
// // // //   religion?: string;
// // // //   ethnicity?: string;
// // // //   caste?: string;
// // // //   minAge?: string;
// // // //   maxAge?: string;
// // // //   district?: string;
// // // // };

// // // // type Props = {
// // // //   onFilter: (filters: Filters) => void;
// // // //   initialFilters?: Filters;
// // // // };

// // // // export default function MatrimonyFilters({ onFilter, initialFilters }: Props) {
// // // //   const [filters, setFilters] = useState<Filters>(initialFilters || {});

// // // //   const handleChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
// // // //     setFilters({ ...filters, [e.target.name]: e.target.value });
// // // //   };

// // // //   const applyFilters = () => onFilter(filters);
// // // //   const resetFilters = () => {
// // // //     setFilters({});
// // // //     onFilter({});
// // // //   };

// // // //   return (
// // // //     <div className="w-full bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 mb-6">
// // // //       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
// // // //         <select
// // // //           name="gender"
// // // //           value={filters.gender || ""}
// // // //           onChange={handleChange}
// // // //           className="w-full border-gray-300 dark:border-gray-600 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
// // // //         >
// // // //           <option value="">ස්ත්‍රී/පුරුෂ: ඕනෑම</option>
// // // //           <option value="FEMALE">ස්ත්‍රී</option>
// // // //           <option value="MALE">පුරුෂ</option>
// // // //         </select>

// // // //         <select
// // // //           name="religion"
// // // //           value={filters.religion || ""}
// // // //           onChange={handleChange}
// // // //           className="w-full border-gray-300 dark:border-gray-600 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
// // // //         >
// // // //           <option value="">ආගම: ඕනෑම</option>
// // // //           <option value="බෞද්ධ">බෞද්ධ</option>
// // // //           <option value="ක්‍රිස්තියානි">ක්‍රිස්තියානි</option>
// // // //           <option value="ඉස්ලාම්">ඉස්ලාම්</option>
// // // //           <option value="හින්දු">හින්දු</option>
// // // //         </select>

// // // //         <select
// // // //           name="ethnicity"
// // // //           value={filters.ethnicity || ""}
// // // //           onChange={handleChange}
// // // //           className="w-full border-gray-300 dark:border-gray-600 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
// // // //         >
// // // //           <option value="">ජාතිය: ඕනෑම</option>
// // // //           <option value="සිංහල">සිංහල</option>
// // // //           <option value="දෙමළ">දෙමළ</option>
// // // //           <option value="මුස්ලිම්">මුස්ලිම්</option>
// // // //           <option value="බර්ගර්">බර්ගර්</option>
// // // //         </select>

// // // //         <select
// // // //           name="caste"
// // // //           value={filters.caste || ""}
// // // //           onChange={handleChange}
// // // //           className="w-full border-gray-300 dark:border-gray-600 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
// // // //         >
// // // //           <option value="">කුලය: ඕනෑම</option>
// // // //           <option value="බත්ගම">බත්ගම</option>
// // // //           <option value="චෝලිය">චෝලිය</option>
// // // //           <option value="කොලඹ හෙට්ටි">කොලඹ හෙට්ටි</option>
// // // //           <option value="දේව">දේව</option>
// // // //           <option value="දුරාව">දුරාව</option>
// // // //           <option value="ගොවිගම">ගොවිගම</option>
// // // //           <option value="හුණු">හුණු</option>
// // // //           <option value="කරාව">කරාව</option>
// // // //           <option value="කුඹල්">කුඹල්</option>
// // // //           <option value="නැකැත්">නැකැත්</option>
// // // //           <option value="ඔලි">ඔලි</option>
// // // //           <option value="පන්න">පන්න</option>
// // // //           <option value="රදළ">රදළ</option>
// // // //           <option value="රජක">රජක</option>
// // // //           <option value="සලාගම">සලාගම</option>
// // // //           <option value="විශ්ව">විශ්ව</option>
// // // //           <option value="වෙනත්">වෙනත්</option>
// // // //         </select>

// // // //         <select
// // // //           name="minAge"
// // // //           value={filters.minAge || ""}
// // // //           onChange={handleChange}
// // // //           className="w-full border-gray-300 dark:border-gray-600 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
// // // //         >
// // // //           <option value="">වයස: ඕනෑම</option>
// // // //           <option value="16">16-20</option>
// // // //           <option value="21">21-25</option>
// // // //           <option value="26">26-30</option>
// // // //           <option value="31">31-35</option>
// // // //           <option value="36">36-40</option>
// // // //           <option value="41">41-45</option>
// // // //           <option value="46">46-50</option>
// // // //           <option value="51">51-55</option>
// // // //           <option value="56">56-60</option>
// // // //         </select>

// // // //         <select
// // // //           name="district"
// // // //           value={filters.district || ""}
// // // //           onChange={handleChange}
// // // //           className="w-full border-gray-300 dark:border-gray-600 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
// // // //         >
// // // //           <option value="">දිස්ත්‍රික්කය: ඕනෑම</option>
// // // //           <option value="මාතර">මාතර</option>
// // // //           <option value="ගාල්ල">ගාල්ල</option>
// // // //           <option value="කොළඹ">කොළඹ</option>
// // // //           <option value="කළුතර">කළුතර</option>
// // // //           <option value="ගම්පහ">ගම්පහ</option>
// // // //           <option value="හම්බන්තොට">හම්බන්තොට</option>
// // // //           <option value="කෑගල්ල">කෑගල්ල</option>
// // // //           <option value="නුවරඑළිය">නුවරඑළිය</option>
// // // //           <option value="මොණරාගල">මොණරාගල</option>
// // // //           <option value="බදුල්ල">බදුල්ල</option>
// // // //           <option value="අනුරාධපුර">අනුරාධපුර</option>
// // // //           <option value="පොළොන්නරුව">පොළොන්නරුව</option>
// // // //           <option value="ත්‍රිකුණාමලය">ත්‍රිකුණාමලය</option>
// // // //           <option value="පුත්තලම">පුත්තලම</option>
// // // //           <option value="යාපනය">යාපනය</option>
// // // //           <option value="රත්නපුර">රත්නපුර</option>
// // // //           <option value="අම්පාර">අම්පාර</option>
// // // //           <option value="කුරුණෑගල">කුරුණෑගල</option>
// // // //           <option value="මඩකලපුව">මඩකලපුව</option>
// // // //           <option value="මාතලේ">මාතලේ</option>
// // // //           <option value="මහනුවර">මහනුවර</option>
// // // //           <option value="වවුනියාව">වවුනියාව</option>
// // // //           <option value="මුලතිව්">මුලතිව්</option>
// // // //           <option value="කිළිනොච්චිය">කිළිනොච්චිය</option>
// // // //           <option value="මන්නාරම">මන්නාරම</option>
// // // //         </select>
// // // //       </div>

// // // //       {/* Buttons */}
// // // //       <div className="flex gap-3 mt-4">
// // // //         <button
// // // //           onClick={applyFilters}
// // // //           className="flex-1 py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
// // // //         >
// // // //           Apply
// // // //         </button>
// // // //         <button
// // // //           onClick={resetFilters}
// // // //           className="flex-1 py-2 px-4 bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-400 dark:hover:bg-gray-500 transition-colors"
// // // //         >
// // // //           Reset
// // // //         </button>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }


// // // "use client";

// // // import { useState } from "react";

// // // type Filters = {
// // //   gender?: string;
// // //   religion?: string;
// // //   ethnicity?: string;
// // //   caste?: string;
// // //   minAge?: string;
// // //   maxAge?: string;
// // //   district?: string;
// // // };

// // // type Props = {
// // //   onFilter: (filters: Filters) => void;
// // //   initialFilters?: Filters;
// // // };

// // // export default function MatrimonyFilters({ onFilter, initialFilters }: Props) {
// // //   const [filters, setFilters] = useState<Filters>(initialFilters || {});

// // //   const handleChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
// // //     setFilters({ ...filters, [e.target.name]: e.target.value });
// // //   };

// // //   const applyFilters = () => onFilter(filters);
// // //   const resetFilters = () => {
// // //     setFilters({});
// // //     onFilter({});
// // //   };

// // //   return (
// // //     <div className="w-full bg-white dark:bg-gray-900 p-6 rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-700 mb-8">
// // //       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
// // //         <select
// // //           name="gender"
// // //           value={filters.gender || ""}
// // //           onChange={handleChange}
// // //           className="w-full border-gray-300 dark:border-gray-600 rounded-xl p-3 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
// // //         >
// // //           <option value="">ස්ත්‍රී/පුරුෂ: ඕනෑම </option>
// // //           <option value="FEMALE">ස්ත්‍රී / FEMALE</option>
// // //           <option value="MALE">පුරුෂ / MALE</option>
// // //         </select>

// // //         <select
// // //           name="religion"
// // //           value={filters.religion || ""}
// // //           onChange={handleChange}
// // //           className="w-full border-gray-300 dark:border-gray-600 rounded-xl p-3 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
// // //         >
// // //           <option value="">ආගම: ඕනෑම </option>
// // //           <option value="Buddhism">බෞද්ධ / Buddhism</option>
// // //           <option value="Catholic">ක්‍රිස්තියානි / Catholic</option>
// // //           <option value="Islam">ඉස්ලාම් / Islam</option>
// // //           <option value="Hindu">හින්දු / Hindu</option>
// // //         </select>

// // //         <select
// // //           name="ethnicity"
// // //           value={filters.ethnicity || ""}
// // //           onChange={handleChange}
// // //           className="w-full border-gray-300 dark:border-gray-600 rounded-xl p-3 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
// // //         >
// // //           <option value="">ජාතිය: ඕනෑම </option>
// // //           <option value="Sinhalese">සිංහල / Sinhalese</option>
// // //           <option value="Tamils">දෙමළ / Tamils</option>
// // //           <option value="Muslims">මුස්ලිම් / Muslims</option>
// // //           <option value="Burghers">බර්ගර් / Burghers</option>
// // //           <option value="Other">වෙනත් / Other</option>
// // //         </select>

// // //         <select
// // //           name="caste"
// // //           value={filters.caste || ""}
// // //           onChange={handleChange}
// // //           className="w-full border-gray-300 dark:border-gray-600 rounded-xl p-3 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
// // //         >
// // //           <option value="">කුලය: ඕනෑම</option>
// // //           <option value="Bathgama">බත්ගම / Bathgama</option>
// // //           <option value="Choliya">චෝලිය / Choliya</option>
// // //           <option value="ColomboChetti">කොලඹ හෙට්ටි / Colombo Chetti</option>
// // //           <option value="Dewa">දේව / Dewa</option>
// // //           <option value="Durawa">දුරාව / Durawa</option>
// // //           <option value="Govigama">ගොවිගම / Govigama</option>
// // //           <option value="Hunu">හුණු / Hunu</option>
// // //           <option value="Karava">කරාව / Karava</option>
// // //           <option value="Kubal">කුඹල් / Kubal</option>
// // //           <option value="Nekath">නැකැත් / Nekath</option>
// // //           <option value="Oli">ඔලි / Oli</option>
// // //           <option value="Panna">පන්න / Panna</option>
// // //           <option value="Radala">රදල / Radala</option>
// // //           <option value="Rajaka">රජක / Rajaka</option>
// // //           <option value="Salagama">සලාගම / Salagama</option>
// // //           <option value="Vishwa">විශ්ව / Vishwa</option>
// // //           <option value="Other">වෙනත් / Other</option>
// // //         </select>

// // //         <select
// // //           name="minAge"
// // //           value={filters.minAge || ""}
// // //           onChange={handleChange}
// // //           className="w-full border-gray-300 dark:border-gray-600 rounded-xl p-3 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
// // //         >
      
// // //         <option value="">උපන් වර්ෂය: ඕනෑම</option>
// // //         <option value="1945-1948">1945-1948</option>
// // //         <option value="1949-1952">1949-1952</option>
// // //         <option value="1953-1956">1953-1956</option>
// // //         <option value="1957-1960">1957-1960</option>
// // //         <option value="1961-1964">1961-1964</option>
// // //         <option value="1965-1968">1965-1968</option>
// // //         <option value="1969-1972">1969-1972</option>
// // //         <option value="1973-1976">1973-1976</option>
// // //         <option value="1977-1980">1977-1980</option>
// // //         <option value="1981-1984">1981-1984</option>
// // //         <option value="1985-1988">1985-1988</option>
// // //         <option value="1989-1992">1989-1992</option>
// // //         <option value="1993-1996">1993-1996</option>
// // //         <option value="1997-2000">1997-2000</option>
// // //         <option value="2001-2004">2001-2004</option>
// // //         <option value="2005-2007">2005-2007</option>

// // //         </select>

// // //         <select
// // //           name="district"
// // //           value={filters.district || ""}
// // //           onChange={handleChange}
// // //           className="w-full border-gray-300 dark:border-gray-600 rounded-xl p-3 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
// // //         >
// // //           <option value="">දිස්ත්‍රික්කය: ඕනෑම</option>
// // //           <option value="Colombo">කොළඹ / Colombo</option>
// // //           <option value="Gampaha">ගම්පහ / Gampaha</option>
// // //           <option value="Kalutara">කළුතර / Kalutara</option>
// // //           <option value="Kandy">මහනුවර / Kandy</option>
// // //           <option value="Matale">මාතලේ / Matale</option>
// // //           <option value="Nuwara Eliya">නුවරඑළිය / Nuwara Eliya</option>
// // //           <option value="Galle">ගාල්ල / Galle</option>
// // //           <option value="Matara">මාතර / Matara</option>
// // //           <option value="Hambantota">හම්බන්තොට / Hambantota</option>
// // //           <option value="Jaffna">යාපනය / Jaffna</option>
// // //           <option value="Kilinochchi">කිලිනොච්චි / Kilinochchi</option>
// // //           <option value="Mannar">මන්නාරම / Mannar</option>
// // //           <option value="Mullaitivu">මුලතිව් / Mullaitivu</option>
// // //           <option value="Vavuniya">වවුනියාව / Vavuniya</option>
// // //           <option value="Trincomalee">ත්‍රිකුණාමලය / Trincomalee</option>
// // //           <option value="Batticaloa">මඩකලපුව / Batticaloa</option>
// // //           <option value="Ampara">අම්පාර / Ampara</option>
// // //           <option value="Kurunegala">කුරුණෑගල / Kurunegala</option>
// // //           <option value="Puttalam">පුත්තලම / Puttalam</option>
// // //           <option value="Anuradhapura">අනුරාධපුරය / Anuradhapura</option>
// // //           <option value="Polonnaruwa">පොළොන්නරුව / Polonnaruwa</option>
// // //           <option value="Badulla">බදුල්ල / Badulla</option>
// // //           <option value="Monaragala">මොණරාගල / Monaragala</option>
// // //           <option value="Ratnapura">රත්නපුර / Ratnapura</option>
// // //           <option value="Kegalle">කෑගල්ල / Kegalle</option>
// // //         </select>
// // //       </div>

// // //       {/* Buttons */}
// // //       <div className="flex gap-4 mt-8">
// // //         <button
// // //           onClick={applyFilters}
// // //           // className="flex-1 py-3 px-4 bg-blue-600 text-white font-semibold rounded-xl shadow-md hover:bg-blue-700 transition-colors duration-200 ease-in-out transform hover:scale-105"
// // //           className="flex-1 py-3 px-4 bg-yellow-400 text-yellow-900 font-semibold rounded-xl shadow-md hover:bg-yellow-300 transition-colors duration-200 ease-in-out transform hover:scale-105"

// // //         >
// // //           Search
// // //         </button>
// // //         <button
// // //           onClick={resetFilters}
// // //           className="flex-1 py-3 px-4 bg-gray-300 dark:bg-gray-700 text-gray-800 dark:text-gray-200 font-semibold rounded-xl shadow-md hover:bg-gray-400 dark:hover:bg-gray-600 transition-colors duration-200 ease-in-out transform hover:scale-105"
// // //         >
// // //           Reset
// // //         </button>
// // //       </div>
// // //     </div>
// // //   );
// // // }