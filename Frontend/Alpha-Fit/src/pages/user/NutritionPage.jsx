// import React, { useState, useEffect, useRef, useCallback } from "react";
// import {
//   LuSearch,
//   LuPlus,
//   LuX,
//   LuFlame,
//   LuFilter,
//   LuLoader,
// } from "react-icons/lu";
// import {
//   searchLocalFoods,
//   getLocalFoodById,
// } from "../../services/nutritionService";

// const searchFood = async (query, pageNum, category, append = false) => {
//   if (!query.trim() || query.trim().length < 2) {
//     setSearchResults([]);
//     return;
//   }
//   setIsSearching(true);
//   try {
//     const resp = await searchLocalFoods(query, pageNum, 20, category);
//     if (append) setSearchResults((prev) => [...prev, ...resp.data]);
//     else setSearchResults(resp.data);
//     setHasMore(resp.pagination.hasMore);
//   } catch (e) {
//     console.error(e);
//   } finally {
//     setIsSearching(false);
//   }
// };

// const viewFoodDetails = async (foodId) => {
//   try {
//     const item = await getLocalFoodById(foodId);
//     if (item) setSelectedFood(item);
//   } catch (e) {
//     console.error(e);
//   }
// };

// export default function NutritionPage() {
//   // Search state
//   const [searchQuery, setSearchQuery] = useState("");
//   const [searchResults, setSearchResults] = useState([]);
//   const [isSearching, setIsSearching] = useState(false);
//   const [page, setPage] = useState(1);
//   const [hasMore, setHasMore] = useState(true);
//   const [selectedCategory, setSelectedCategory] = useState("all");
//   const [selectedFood, setSelectedFood] = useState(null);

//   // Categories
//   const categories = [
//     "all",
//     "Protein",
//     "Carbs",
//     "Vegetables",
//     "Fruits",
//     "Dairy",
//     "Snacks",
//     "Beverages",
//   ];

//   // Infinite scroll observer
//   const observer = useRef();
//   const lastFoodElementRef = useCallback(
//     (node) => {
//       if (isSearching) return;
//       if (observer.current) observer.current.disconnect();

//       observer.current = new IntersectionObserver((entries) => {
//         if (entries[0].isIntersecting && hasMore) {
//           setPage((prevPage) => prevPage + 1);
//         }
//       });

//       if (node) observer.current.observe(node);
//     },
//     [isSearching, hasMore]
//   );

//   // Search API call
//   const searchFood = async (query, pageNum, category, append = false) => {
//     if (!query.trim() || query.trim().length < 2) {
//       setSearchResults([]);
//       return;
//     }

//     setIsSearching(true);

//     try {
//       const params = new URLSearchParams({
//         q: query,
//         page: pageNum,
//         limit: 20,
//         category: category !== "all" ? category : "",
//         sortBy: "relevance",
//       });

//       const response = await fetch(`/api/nutrition/search?${params}`, {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//           "Content-Type": "application/json",
//         },
//       });

//       if (!response.ok) throw new Error("Search failed");

//       const data = await response.json();

//       if (append) {
//         setSearchResults((prev) => [...prev, ...data.data]);
//       } else {
//         setSearchResults(data.data);
//       }

//       setHasMore(data.pagination.hasMore);
//     } catch (error) {
//       console.error("Search error:", error);
//     } finally {
//       setIsSearching(false);
//     }
//   };

//   // Debounced search
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       if (searchQuery.trim().length >= 2) {
//         setPage(1);
//         setSearchResults([]);
//         searchFood(searchQuery, 1, selectedCategory, false);
//       }
//     }, 400);

//     return () => clearTimeout(timer);
//   }, [searchQuery, selectedCategory]);

//   // Load more on page change
//   useEffect(() => {
//     if (page > 1 && searchQuery.trim().length >= 2) {
//       searchFood(searchQuery, page, selectedCategory, true);
//     }
//   }, [page]);

//   // View food details
//   const viewFoodDetails = async (foodId) => {
//     try {
//       const response = await fetch(`/api/nutrition/foods/${foodId}`, {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       });

//       if (!response.ok) throw new Error("Failed to fetch food details");

//       const data = await response.json();
//       setSelectedFood(data.data);
//     } catch (error) {
//       console.error("Error fetching food details:", error);
//     }
//   };

//   // Rest of your component code (totals, add to log, etc.)
//   // ... (keep existing code)

//   return (
//     <div className="space-y-6 animate-fadeIn">
//       {/* Header */}
//       <div>
//         <h1 className="text-3xl font-bold text-white mb-2">
//           Nutrition Tracker
//         </h1>
//         <p className="text-gray-400">Search from 100,000+ food items</p>
//       </div>

//       {/* Daily Summary Cards - Keep existing */}
//       {/* ... */}

//       {/* Search Section */}
//       <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
//         <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
//           <LuSearch className="text-purple-400" />
//           Search Food Database
//         </h2>

//         {/* Category Filter */}
//         <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
//           {categories.map((cat) => (
//             <button
//               key={cat}
//               onClick={() => {
//                 setSelectedCategory(cat);
//                 setPage(1);
//                 setSearchResults([]);
//               }}
//               className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
//                 selectedCategory === cat
//                   ? "bg-purple-600 text-white"
//                   : "bg-gray-700 text-gray-300 hover:bg-gray-600"
//               }`}
//             >
//               {cat}
//             </button>
//           ))}
//         </div>

//         {/* Search Input */}
//         <div className="relative">
//           <LuSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
//           <input
//             type="text"
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             placeholder="Search food (min 2 characters)..."
//             className="w-full pl-12 pr-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-600 transition-colors"
//           />
//           {searchQuery && (
//             <button
//               onClick={() => {
//                 setSearchQuery("");
//                 setSearchResults([]);
//               }}
//               className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
//             >
//               <LuX className="w-5 h-5" />
//             </button>
//           )}
//         </div>

//         {/* Search Results with Infinite Scroll */}
//         {searchQuery.trim().length >= 2 && (
//           <div className="mt-4 space-y-2 max-h-96 overflow-y-auto">
//             {searchResults.length > 0 ? (
//               <>
//                 {searchResults.map((food, index) => {
//                   // Attach ref to last element for infinite scroll
//                   if (searchResults.length === index + 1) {
//                     return (
//                       <button
//                         ref={lastFoodElementRef}
//                         key={food._id}
//                         onClick={() => viewFoodDetails(food._id)}
//                         className="w-full p-4 bg-gray-900/50 hover:bg-gray-900 border border-gray-700 hover:border-purple-600 rounded-lg transition-all text-left"
//                       >
//                         <div className="flex items-center justify-between">
//                           <div className="flex-1">
//                             <h3 className="font-semibold text-white">
//                               {food.name}
//                             </h3>
//                             {food.brand && (
//                               <p className="text-xs text-gray-500">
//                                 {food.brand}
//                               </p>
//                             )}
//                             <div className="flex gap-4 mt-1 text-sm">
//                               <span className="text-orange-400">
//                                 {food.calories} cal
//                               </span>
//                               <span className="text-green-400">
//                                 {food.protein}g P
//                               </span>
//                               <span className="text-blue-400">
//                                 {food.carbs}g C
//                               </span>
//                               <span className="text-yellow-400">
//                                 {food.fats}g F
//                               </span>
//                             </div>
//                           </div>
//                           <LuPlus className="text-purple-400 w-5 h-5" />
//                         </div>
//                       </button>
//                     );
//                   } else {
//                     return (
//                       <button
//                         key={food._id}
//                         onClick={() => viewFoodDetails(food._id)}
//                         className="w-full p-4 bg-gray-900/50 hover:bg-gray-900 border border-gray-700 hover:border-purple-600 rounded-lg transition-all text-left"
//                       >
//                         <div className="flex items-center justify-between">
//                           <div className="flex-1">
//                             <h3 className="font-semibold text-white">
//                               {food.name}
//                             </h3>
//                             {food.brand && (
//                               <p className="text-xs text-gray-500">
//                                 {food.brand}
//                               </p>
//                             )}
//                             <div className="flex gap-4 mt-1 text-sm">
//                               <span className="text-orange-400">
//                                 {food.calories} cal
//                               </span>
//                               <span className="text-green-400">
//                                 {food.protein}g P
//                               </span>
//                               <span className="text-blue-400">
//                                 {food.carbs}g C
//                               </span>
//                               <span className="text-yellow-400">
//                                 {food.fats}g F
//                               </span>
//                             </div>
//                           </div>
//                           <LuPlus className="text-purple-400 w-5 h-5" />
//                         </div>
//                       </button>
//                     );
//                   }
//                 })}

//                 {/* Loading indicator for infinite scroll */}
//                 {isSearching && (
//                   <div className="text-center py-4">
//                     <LuLoader className="w-6 h-6 animate-spin mx-auto text-purple-400" />
//                     <p className="text-gray-400 text-sm mt-2">
//                       Loading more...
//                     </p>
//                   </div>
//                 )}
//               </>
//             ) : (
//               !isSearching && (
//                 <div className="text-center py-8">
//                   <p className="text-gray-400">No results found</p>
//                 </div>
//               )
//             )}
//           </div>
//         )}

//         {/* Initial loading */}
//         {isSearching && searchResults.length === 0 && (
//           <div className="text-center py-8">
//             <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
//             <p className="text-gray-400 mt-2">Searching...</p>
//           </div>
//         )}
//       </div>

//       {/* Rest of your component (Today's Log, Modal, etc.) */}
//       {/* Keep existing code */}
//     </div>
//   );
// }

// import Papa from "papaparse";
// import { useEffect, useState } from "react";
// import { LuPlus } from "react-icons/lu";
// import axios from "axios";
// import React, { useState, useEffect, useRef, useCallback } from "react";
// import {
//   LuSearch,
//   LuPlus,
//   LuX,
//   LuLoader,
// } from "react-icons/lu";
// import {
//   searchLocalFoods,
//   getLocalFoodById,
// } from "../../services/nutritionService";

// export default function NutritionPage() {
//   // Search state
//   const [searchQuery, setSearchQuery] = useState("");
//   const [searchResults, setSearchResults] = useState([]);
//   const [isSearching, setIsSearching] = useState(false);
//   const [page, setPage] = useState(1);
//   const [hasMore, setHasMore] = useState(true);
//   const [selectedCategory, setSelectedCategory] = useState("all");
//   const [selectedFood, setSelectedFood] = useState(null);

//   // Categories
//   const categories = [
//     "all",
//     "Protein",
//     "Carbs",
//     "Vegetables",
//     "Fruits",
//     "Dairy",
//     "Snacks",
//     "Beverages",
//   ];

//   // Infinite scroll observer
//   const observer = useRef();
//   const lastFoodElementRef = useCallback(
//     (node) => {
//       if (isSearching) return;
//       if (observer.current) observer.current.disconnect();

//       observer.current = new IntersectionObserver((entries) => {
//         if (entries[0].isIntersecting && hasMore) {
//           setPage((prevPage) => prevPage + 1);
//         }
//       });

//       if (node) observer.current.observe(node);
//     },
//     [isSearching, hasMore]
//   );

//   // ✅ Local search function (using searchLocalFoods)
//   const handleSearch = async (query, pageNum, category, append = false) => {
//     if (!query.trim() || query.trim().length < 2) {
//       setSearchResults([]);
//       return;
//     }

//     setIsSearching(true);
//     try {
//       const resp = await searchLocalFoods(query, pageNum, 20, category);
//       if (append) {
//         setSearchResults((prev) => [...prev, ...resp.data]);
//       } else {
//         setSearchResults(resp.data);
//       }
//       setHasMore(resp.pagination?.hasMore || false);
//     } catch (error) {
//       console.error("Search error:", error);
//     } finally {
//       setIsSearching(false);
//     }
//   };

//   // ✅ View food details (using getLocalFoodById)
//   const viewFoodDetails = async (foodId) => {
//     try {
//       const item = await getLocalFoodById(foodId);
//       if (item) setSelectedFood(item);
//     } catch (error) {
//       console.error("Error fetching food details:", error);
//     }
//   };

//   // Debounced search
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       if (searchQuery.trim().length >= 2) {
//         setPage(1);
//         setSearchResults([]);
//         handleSearch(searchQuery, 1, selectedCategory, false);
//       }
//     }, 400);
//     return () => clearTimeout(timer);
//   }, [searchQuery, selectedCategory]);

//   // Load more on page change
//   useEffect(() => {
//     if (page > 1 && searchQuery.trim().length >= 2) {
//       handleSearch(searchQuery, page, selectedCategory, true);
//     }
//   }, [page]);

//   return (
//     <div className="space-y-6 animate-fadeIn">
//       {/* Header */}
//       <div>
//         <h1 className="text-3xl font-bold text-white mb-2">
//           Nutrition Tracker
//         </h1>
//         <p className="text-gray-400">Search from 100,000+ food items</p>
//       </div>

//       {/* Search Section */}
//       <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
//         <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
//           <LuSearch className="text-purple-400" />
//           Search Food Database
//         </h2>

//         {/* Category Filter */}
//         <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
//           {categories.map((cat) => (
//             <button
//               key={cat}
//               onClick={() => {
//                 setSelectedCategory(cat);
//                 setPage(1);
//                 setSearchResults([]);
//               }}
//               className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
//                 selectedCategory === cat
//                   ? "bg-purple-600 text-white"
//                   : "bg-gray-700 text-gray-300 hover:bg-gray-600"
//               }`}
//             >
//               {cat}
//             </button>
//           ))}
//         </div>

//         {/* Search Input */}
//         <div className="relative">
//           <LuSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
//           <input
//             type="text"
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             placeholder="Search food (min 2 characters)..."
//             className="w-full pl-12 pr-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-600 transition-colors"
//           />
//           {searchQuery && (
//             <button
//               onClick={() => {
//                 setSearchQuery("");
//                 setSearchResults([]);
//               }}
//               className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
//             >
//               <LuX className="w-5 h-5" />
//             </button>
//           )}
//         </div>

//         {/* Search Results */}
//         {searchQuery.trim().length >= 2 && (
//           <div className="mt-4 space-y-2 max-h-96 overflow-y-auto">
//             {searchResults.length > 0 ? (
//               <>
//                 {searchResults.map((food, index) => {
//                   const isLast = searchResults.length === index + 1;
//                   const refProp = isLast ? { ref: lastFoodElementRef } : {};

//                   return (
//                     <button
//                       key={food._id}
//                       {...refProp}
//                       onClick={() => viewFoodDetails(food._id)}
//                       className="w-full p-4 bg-gray-900/50 hover:bg-gray-900 border border-gray-700 hover:border-purple-600 rounded-lg transition-all text-left"
//                     >
//                       <div className="flex items-center justify-between">
//                         <div className="flex-1">
//                           <h3 className="font-semibold text-white">
//                             {food.name}
//                           </h3>
//                           {food.brand && (
//                             <p className="text-xs text-gray-500">
//                               {food.brand}
//                             </p>
//                           )}
//                           <div className="flex gap-4 mt-1 text-sm">
//                             <span className="text-orange-400">
//                               {food.calories} cal
//                             </span>
//                             <span className="text-green-400">
//                               {food.protein}g P
//                             </span>
//                             <span className="text-blue-400">
//                               {food.carbs}g C
//                             </span>
//                             <span className="text-yellow-400">
//                               {food.fats}g F
//                             </span>
//                           </div>
//                         </div>
//                         <LuPlus className="text-purple-400 w-5 h-5" />
//                       </div>
//                     </button>
//                   );
//                 })}

//                 {/* Loading indicator for infinite scroll */}
//                 {isSearching && (
//                   <div className="text-center py-4">
//                     <LuLoader className="w-6 h-6 animate-spin mx-auto text-purple-400" />
//                     <p className="text-gray-400 text-sm mt-2">
//                       Loading more...
//                     </p>
//                   </div>
//                 )}
//               </>
//             ) : (
//               !isSearching && (
//                 <div className="text-center py-8">
//                   <p className="text-gray-400">No results found</p>
//                 </div>
//               )
//             )}
//           </div>
//         )}

//         {/* Initial loading */}
//         {isSearching && searchResults.length === 0 && (
//           <div className="text-center py-8">
//             <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
//             <p className="text-gray-400 mt-2">Searching...</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// import React, { useState, useEffect, useRef, useCallback } from "react";
// import Papa from "papaparse";
// import axios from "axios";
// import { LuSearch, LuPlus, LuX, LuLoader } from "react-icons/lu";
// import {
//   searchLocalFoods,
//   getLocalFoodById,
// } from "../../services/nutritionService";

// export default function NutritionPage() {
//   // State
//   const [searchQuery, setSearchQuery] = useState("");
//   const [searchResults, setSearchResults] = useState([]);
//   const [isSearching, setIsSearching] = useState(false);
//   const [page, setPage] = useState(1);
//   const [hasMore, setHasMore] = useState(true);
//   const [selectedCategory, setSelectedCategory] = useState("all");
//   const [selectedFood, setSelectedFood] = useState(null);
//   const [localFoods, setLocalFoods] = useState([]);

//   // ✅ Load CSV (local nutrition data)
//   useEffect(() => {
//     Papa.parse("/data/nutrition_data.csv", {
//       download: true,
//       header: true,
//       complete: (result) => {
//         console.log("CSV result:", result.data.slice(0, 5));
//         setLocalFoods(result.data);
//         console.log("Loaded CSV foods:", result.data.length);
//       },
//       error: (err) => console.error("CSV load error:", err),
//     });
//   }, []);

//   // Categories
//   const categories = [
//     "all",
//     "Protein",
//     "Carbs",
//     "Vegetables",
//     "Fruits",
//     "Dairy",
//     "Snacks",
//     "Beverages",
//   ];

//   // Infinite scroll observer
//   const observer = useRef();
//   const lastFoodElementRef = useCallback(
//     (node) => {
//       if (isSearching) return;
//       if (observer.current) observer.current.disconnect();

//       observer.current = new IntersectionObserver((entries) => {
//         if (entries[0].isIntersecting && hasMore) {
//           setPage((prevPage) => prevPage + 1);
//         }
//       });

//       if (node) observer.current.observe(node);
//     },
//     [isSearching, hasMore]
//   );

//   // ✅ Local search using CSV data
//   // const handleSearch = (query) => {
//   //   if (!query.trim() || query.trim().length < 2) {
//   //     setSearchResults([]);
//   //     return;
//   //   }

//   //   setIsSearching(true);

//   //   const filtered = localFoods.filter((food) => {
//   //     const matchesQuery = food.Name?.toLowerCase().includes(
//   //       query.toLowerCase()
//   //     );
//   //     const matchesCategory =
//   //       selectedCategory === "all" ||
//   //       food.Category?.toLowerCase() === selectedCategory.toLowerCase();
//   //     return matchesQuery && matchesCategory;
//   //   });

//   //   setSearchResults(filtered);
//   //   setIsSearching(false);
//   // };

//   // ✅ Simplified local search using CSV data

//   const handleSearch = (query) => {
//     if (!query.trim() || query.trim().length < 1) {
//       setSearchResults(localFoods); // show all if empty
//       return;
//     }

//     setIsSearching(true);

//     const filtered = localFoods.filter((food) => {
//       const name = food.Name?.toLowerCase() || food.name?.toLowerCase() || "";
//       return name.includes(query.toLowerCase());
//     });

//     setSearchResults(filtered);
//     setIsSearching(false);
//   };

//   // ✅ Add to Dashboard
//   const handleAddToDashboard = async (food) => {
//     try {
//       await axios.post("http://localhost:8000/api/dashboard/nutrition", {
//         foodName: food.Name,
//         calories: food.Calories,
//         protein: food.Protein,
//         carbs: food.Carbs,
//         fats: food.Fat,
//       });

//       alert(`${food.Name} added to your dashboard!`);
//     } catch (error) {
//       console.error("Error adding food to dashboard:", error);
//     }
//   };

//   // Debounce search
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       if (searchQuery.trim().length >= 2) {
//         handleSearch(searchQuery);
//       }
//     }, 400);
//     return () => clearTimeout(timer);
//   }, [searchQuery, selectedCategory, localFoods]);

//   return (
//     <div className="space-y-6 animate-fadeIn">
//       {/* {localFoods.length > 0 ? (
//         <div className="text-white">
//           <h2 className="text-xl font-bold mb-2">Loaded Foods (debug)</h2>
//           <ul>
//             {localFoods.slice(0, 10).map((f, i) => (
//               <li key={i}>{f.Name || f.name}</li>
//             ))}
//           </ul>
//         </div>
//       ) : (
//         <p className="text-gray-400">No foods loaded yet</p>
//       )} */}
//       {/* Header */}
//       <div>
//         <h1 className="text-3xl font-bold text-white mb-2">
//           Nutrition Tracker
//         </h1>
//         <p className="text-gray-400">
//           Search and add food items from your nutrition database
//         </p>
//       </div>

//       {/* Search Section */}
//       <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
//         <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
//           <LuSearch className="text-purple-400" />
//           Search Food Database
//         </h2>

//         {/* Category Filter */}
//         <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
//           {categories.map((cat) => (
//             <button
//               key={cat}
//               onClick={() => {
//                 setSelectedCategory(cat);
//                 handleSearch(searchQuery);
//               }}
//               className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
//                 selectedCategory === cat
//                   ? "bg-purple-600 text-white"
//                   : "bg-gray-700 text-gray-300 hover:bg-gray-600"
//               }`}
//             >
//               {cat}
//             </button>
//           ))}
//         </div>

//         {/* Search Input */}
//         <div className="relative">
//           <LuSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
//           <input
//             type="text"
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             placeholder="Search food (min 2 characters)..."
//             className="w-full pl-12 pr-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-600 transition-colors"
//           />
//           {searchQuery && (
//             <button
//               onClick={() => setSearchQuery("")}
//               className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
//             >
//               <LuX className="w-5 h-5" />
//             </button>
//           )}
//         </div>

//         {/* Search Results */}
//         {searchQuery.trim().length >= 2 && (
//           <div className="mt-4 space-y-2 max-h-96 overflow-y-auto">
//             {isSearching ? (
//               <div className="text-center py-8">
//                 <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
//                 <p className="text-gray-400 mt-2">Searching...</p>
//               </div>
//             ) : searchResults.length > 0 ? (
//               <>
//                 {searchResults.map((food, index) => {
//                   const isLast = searchResults.length === index + 1;
//                   const refProp = isLast ? { ref: lastFoodElementRef } : {};

//                   return (
//                     <div
//                       key={index}
//                       {...refProp}
//                       className="w-full p-4 bg-gray-900/50 hover:bg-gray-900 border border-gray-700 hover:border-purple-600 rounded-lg transition-all text-left flex justify-between items-center"
//                     >
//                       <div>
//                         <h3 className="font-semibold text-white">
//                           {food.Name}
//                         </h3>
//                         <p className="text-xs text-gray-500">{food.Category}</p>
//                         <div className="flex gap-4 mt-1 text-sm">
//                           <span className="text-orange-400">
//                             {food.Calories} cal
//                           </span>
//                           <span className="text-green-400">
//                             {food.Protein}g P
//                           </span>
//                           <span className="text-blue-400">{food.Carbs}g C</span>
//                           <span className="text-yellow-400">{food.Fat}g F</span>
//                         </div>
//                       </div>

//                       <button
//                         onClick={() => handleAddToDashboard(food)}
//                         className="bg-purple-600 p-2 rounded-full hover:bg-purple-700"
//                       >
//                         <LuPlus className="text-white w-5 h-5" />
//                       </button>
//                     </div>
//                   );
//                 })}
//               </>
//             ) : (
//               <div className="text-center py-8">
//                 <p className="text-gray-400">No results found</p>
//               </div>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// import React, { useState, useEffect, useRef, useCallback } from "react";
// import Papa from "papaparse";
// import axios from "axios";
// import { LuSearch, LuPlus, LuX, LuLoader } from "react-icons/lu";
// import {
//   searchLocalFoods,
//   getLocalFoodById,
// } from "../../services/nutritionService";

// export default function NutritionPage() {
//   // State
//   const [searchQuery, setSearchQuery] = useState("");
//   const [searchResults, setSearchResults] = useState([]);
//   const [isSearching, setIsSearching] = useState(false);
//   const [page, setPage] = useState(1);
//   const [hasMore, setHasMore] = useState(true);
//   const [selectedCategory, setSelectedCategory] = useState("all");
//   const [selectedFood, setSelectedFood] = useState(null);
//   const [localFoods, setLocalFoods] = useState([]);
//   const [addingFood, setAddingFood] = useState(false);

//   // ✅ Load CSV (local nutrition data)
//   useEffect(() => {
//     Papa.parse("/data/nutrition_data.csv", {
//       download: true,
//       header: true,
//       complete: (result) => {
//         console.log("CSV sample:", result.data.slice(0, 5));
//         setLocalFoods(result.data);
//         console.log("Loaded CSV foods:", result.data.length);
//       },
//       error: (err) => console.error("CSV load error:", err),
//     });
//   }, []);

//   // Categories
//   const categories = [
//     "all",
//     "Protein",
//     "Carbs",
//     "Vegetables",
//     "Fruits",
//     "Dairy",
//     "Snacks",
//     "Beverages",
//   ];

//   // Infinite scroll observer
//   const observer = useRef();
//   const lastFoodElementRef = useCallback(
//     (node) => {
//       if (isSearching) return;
//       if (observer.current) observer.current.disconnect();

//       observer.current = new IntersectionObserver((entries) => {
//         if (entries[0].isIntersecting && hasMore) {
//           setPage((prevPage) => prevPage + 1);
//         }
//       });

//       if (node) observer.current.observe(node);
//     },
//     [isSearching, hasMore]
//   );

//   // ✅ Simplified local search using CSV data
//   const handleSearch = (query) => {
//     if (!query.trim() || query.trim().length < 1) {
//       setSearchResults(localFoods);
//       return;
//     }

//     setIsSearching(true);

//     const filtered = localFoods.filter((food) => {
//       const name = food.Name?.toLowerCase() || food.name?.toLowerCase() || "";
//       return name.includes(query.toLowerCase());
//     });

//     setSearchResults(filtered);
//     setIsSearching(false);
//   };

//   // ✅ Add to Dashboard (Step 3 implementation)
//   const handleAddToDashboard = async (food) => {
//     try {
//       setAddingFood(true);

//       // ensure numeric values
//       const data = {
//         foodName: food.Name,
//         calories: Number(food.Calories) || 0,
//         protein: Number(food.Protein) || 0,
//         carbs: Number(food.Carbs) || 0,
//         fats: Number(food.Fat) || 0,
//       };

//       // POST to backend
//       await axios.post(
//         "http://localhost:8000/api/dashboard/nutrition",
//         data,
//         {
//           withCredentials: true, // 👈 important for cookies
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem("token")}`, // 👈 if using JWT tokens
//           },
//         } // 👈 important if using cookies/auth
//       );

//       // success feedback
//       alert(`${food.Name} added to your dashboard successfully!`);
//     } catch (error) {
//       console.error("Error adding food to dashboard:", error);
//       alert("Failed to add this food. Please try again.");
//     } finally {
//       setAddingFood(false);
//     }
//   };

//   // Debounce search
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       if (searchQuery.trim().length >= 2) {
//         handleSearch(searchQuery);
//       }
//     }, 400);
//     return () => clearTimeout(timer);
//   }, [searchQuery, selectedCategory, localFoods]);

//   return (
//     <div className="space-y-6 animate-fadeIn">
//       {/* Header */}
//       <div>
//         <h1 className="text-3xl font-bold text-white mb-2">
//           Nutrition Tracker
//         </h1>
//         <p className="text-gray-400">
//           Search and add food items from your nutrition database
//         </p>
//       </div>

//       {/* Search Section */}
//       <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
//         <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
//           <LuSearch className="text-purple-400" />
//           Search Food Database
//         </h2>

//         {/* Category Filter */}
//         <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
//           {categories.map((cat) => (
//             <button
//               key={cat}
//               onClick={() => {
//                 setSelectedCategory(cat);
//                 handleSearch(searchQuery);
//               }}
//               className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
//                 selectedCategory === cat
//                   ? "bg-purple-600 text-white"
//                   : "bg-gray-700 text-gray-300 hover:bg-gray-600"
//               }`}
//             >
//               {cat}
//             </button>
//           ))}
//         </div>

//         {/* Search Input */}
//         <div className="relative">
//           <LuSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
//           <input
//             type="text"
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             placeholder="Search food (min 2 characters)..."
//             className="w-full pl-12 pr-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-600 transition-colors"
//           />
//           {searchQuery && (
//             <button
//               onClick={() => setSearchQuery("")}
//               className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
//             >
//               <LuX className="w-5 h-5" />
//             </button>
//           )}
//         </div>

//         {/* Search Results */}
//         {searchQuery.trim().length >= 2 && (
//           <div className="mt-4 space-y-2 max-h-96 overflow-y-auto">
//             {isSearching ? (
//               <div className="text-center py-8">
//                 <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
//                 <p className="text-gray-400 mt-2">Searching...</p>
//               </div>
//             ) : searchResults.length > 0 ? (
//               <>
//                 {searchResults.map((food, index) => {
//                   const isLast = searchResults.length === index + 1;
//                   const refProp = isLast ? { ref: lastFoodElementRef } : {};

//                   return (
//                     <div
//                       key={index}
//                       {...refProp}
//                       className="w-full p-4 bg-gray-900/50 hover:bg-gray-900 border border-gray-700 hover:border-purple-600 rounded-lg transition-all text-left flex justify-between items-center"
//                     >
//                       <div>
//                         <h3 className="font-semibold text-white">
//                           {food.Name}
//                         </h3>
//                         <p className="text-xs text-gray-500">{food.Category}</p>
//                         <div className="flex gap-4 mt-1 text-sm">
//                           <span className="text-orange-400">
//                             {food.Calories} cal
//                           </span>
//                           <span className="text-green-400">
//                             {food.Protein}g P
//                           </span>
//                           <span className="text-blue-400">{food.Carbs}g C</span>
//                           <span className="text-yellow-400">{food.Fat}g F</span>
//                         </div>
//                       </div>

//                       <button
//                         onClick={() => handleAddToDashboard(food)}
//                         disabled={addingFood}
//                         className={`${
//                           addingFood
//                             ? "bg-gray-600 cursor-not-allowed"
//                             : "bg-purple-600 hover:bg-purple-700"
//                         } p-2 rounded-full transition`}
//                       >
//                         <LuPlus className="text-white w-5 h-5" />
//                       </button>
//                     </div>
//                   );
//                 })}
//               </>
//             ) : (
//               <div className="text-center py-8">
//                 <p className="text-gray-400">No results found</p>
//               </div>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }


// import React, { useState, useEffect, useRef, useCallback } from "react";
// import Papa from "papaparse";
// import axios from "axios";
// import { LuSearch, LuPlus, LuX, LuLoader, LuUtensilsCrossed, LuFlame } from "react-icons/lu";
// import toast from "react-hot-toast";

// export default function NutritionPage() {
//   const [searchQuery, setSearchQuery] = useState("");
//   const [searchResults, setSearchResults] = useState([]);
//   const [isSearching, setIsSearching] = useState(false);
//   const [selectedCategory, setSelectedCategory] = useState("all");
//   const [localFoods, setLocalFoods] = useState([]);
//   const [addingFood, setAddingFood] = useState(false);

//   // Load the current CSV data from the public folder
//   useEffect(() => {
//     Papa.parse("/data/nutrition_data.csv", {
//       download: true,
//       header: true,
//       skipEmptyLines: true,
//       complete: (result) => {
//         setLocalFoods(result.data);
//         // Initially show all items
//         setSearchResults(result.data.slice(0, 20));
//       },
//       error: (err) => {
//         console.error("CSV load error:", err);
//         toast.error("Database Connection Failed");
//       },
//     });
//   }, []);

//   const categories = ["all", "Protein", "Carbs", "Vegetables", "Fruits", "Dairy", "Snacks", "Beverages"];

//   // Logic to handle search across your existing dataset
//   const handleSearch = useCallback((query, category) => {
//     setIsSearching(true);
    
//     // Simulate a quick processing delay for that high-tech feel
//     setTimeout(() => {
//       let filtered = localFoods;

//       if (category !== "all") {
//         filtered = filtered.filter(f => f.Category === category);
//       }

//       if (query.trim().length >= 2) {
//         filtered = filtered.filter((food) => {
//           const name = (food.Name || "").toLowerCase();
//           return name.includes(query.toLowerCase());
//         });
//       }

//       setSearchResults(filtered.slice(0, 50)); // Limit view for performance
//       setIsSearching(false);
//     }, 300);
//   }, [localFoods]);

//   // Syncing with your Unit_23 Dashboard backend
//   const handleAddToDashboard = async (food) => {
//     try {
//       setAddingFood(true);
//       const data = {
//         foodName: food.Name,
//         calories: Number(food.Calories) || 0,
//         protein: Number(food.Protein) || 0,
//         carbs: Number(food.Carbs) || 0,
//         fats: Number(food.Fat) || 0,
//       };

//       await axios.post("http://localhost:8000/api/dashboard/nutrition", data, {
//         headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
//       });

//       toast.success(`${food.Name} added to Fuel Analysis`);
//     } catch (error) {
//       toast.error("Failed to update dashboard");
//     } finally {
//       setAddingFood(false);
//     }
//   };

//   useEffect(() => {
//     handleSearch(searchQuery, selectedCategory);
//   }, [searchQuery, selectedCategory, handleSearch]);

//   return (
//     <div className="bg-neutral-950 border border-white/10 p-8 h-full flex flex-col relative font-sans overflow-hidden animate-in fade-in duration-500">
      
//       {/* 01. HEADER */}
//       <div className="mb-8 border-b border-white/5 pb-6">
//         <h1 className="text-4xl font-black italic uppercase tracking-tighter text-white flex items-center gap-3">
//           <LuUtensilsCrossed className="text-rose-600" /> Fuel_Analysis
//         </h1>
//         <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] mt-1">
//           Nutritional_Intake_Sector: Jaipur
//         </p>
//       </div>

//       {/* 02. SEARCH INTERFACE */}
//       <div className="space-y-6">
//         <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
//           {categories.map((cat) => (
//             <button
//               key={cat}
//               onClick={() => setSelectedCategory(cat)}
//               className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all italic border ${
//                 selectedCategory === cat
//                   ? "bg-rose-600 border-rose-600 text-white"
//                   : "bg-transparent border-white/10 text-white/40 hover:border-white/20"
//               }`}
//             >
//               {cat}
//             </button>
//           ))}
//         </div>

//         <div className="relative">
//           <LuSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-rose-600 w-5 h-5" />
//           <input
//             type="text"
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             placeholder="SCAN_FOR_FOOD_DATA..."
//             className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 text-white font-bold italic placeholder:text-white/10 focus:outline-none focus:border-rose-600 transition-all"
//           />
//         </div>

//         {/* 03. RESULTS GRID */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
//           {isSearching ? (
//             <div className="col-span-full py-20 flex flex-col items-center opacity-20">
//               <LuLoader className="w-8 h-8 animate-spin mb-4" />
//               <p className="text-[10px] font-black uppercase tracking-widest">Querying_Database...</p>
//             </div>
//           ) : searchResults.map((food, index) => (
//             <div key={index} className="bg-neutral-900/50 border border-white/5 p-4 flex justify-between items-center group hover:border-rose-600/50 transition-all">
//               <div>
//                 <h3 className="font-black italic text-white uppercase text-sm tracking-tight">{food.Name}</h3>
//                 <div className="flex gap-4 mt-2">
//                   <span className="text-[10px] font-bold text-rose-500 italic flex items-center gap-1">
//                     <LuFlame size={10} /> {food.Calories} CAL
//                   </span>
//                   <span className="text-[10px] font-bold text-white/40 italic">{food.Protein}G PROTEIN</span>
//                 </div>
//               </div>
//               <button
//                 onClick={() => handleAddToDashboard(food)}
//                 disabled={addingFood}
//                 className="p-3 bg-white/5 hover:bg-rose-600 text-white transition-all group"
//               >
//                 <LuPlus className="group-hover:scale-125 transition-transform" />
//               </button>
//             </div>
//           ))}
//         </div>
//       </div>

//       <footer className="mt-auto pt-8 border-t border-white/5 opacity-10 text-[8px] font-black text-white uppercase tracking-[0.5em]">
//         AlphaFit_Nutritional_Sync_Active // Unit_23_Authorized
//       </footer>
//     </div>
//   );
// }

import React, { useState, useEffect, useCallback } from "react";
import Papa from "papaparse";
import axios from "axios";
import axiosInstance from "../../utils/axiosInstance";
import { 
  LuSearch, LuPlus, LuX, LuLoader, 
  LuUtensilsCrossed, LuFlame, LuDumbbell 
} from "react-icons/lu";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const cleanFoodName = (name) => {
  if (!name) return "";
  return name.replace(/\s*\([^)]*\)/g, '').trim();
};

const extractBaseUnit = (name) => {
  const match = name?.match(/\(([^)]+)\)/);
  return match ? match[1] : "1 serving / unit";
};

export default function NutritionPage() {
  const navigate= useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [localFoods, setLocalFoods] = useState([]);
  const [addingFood, setAddingFood] = useState(false);

  // Modal State for Quantity
  const [selectedFoodForQuantity, setSelectedFoodForQuantity] = useState(null);
  const [quantityInput, setQuantityInput] = useState(1);

  // 01. DATABASE INITIALIZATION

  useEffect(() => {
  const fetchFoods = async () => {
    try {
      const response = await axiosInstance.get("/food");
      setLocalFoods(response.data.data);
      setSearchResults(response.data.data.slice(0, 15));
    } catch (error) {
      console.error(error);
      toast.error("DATABASE_OFFLINE");
    }
  };

  fetchFoods();
}, []);
  // useEffect(() => {
  //   Papa.parse("/data/nutrition_data.csv", {
  //     download: true,
  //     header: true,
  //     skipEmptyLines: true,
  //     complete: (result) => {
  //       setLocalFoods(result.data);
  //       setSearchResults(result.data.slice(0, 15));
  //     },
  //     error: (err) => {
  //       console.error("Critical: CSV Link Severed", err);
  //       toast.error("DATABASE_OFFLINE");
  //     },
  //   });
  // }, []);

  const categories = ["all", "Protein", "Carbs", "Vegetables", "Fruits", "Dairy", "Snacks", "Beverages"];

  // 02. LINEAR SEARCH LOGIC
  const handleSearch = useCallback((query, category) => {
    setIsSearching(true);
    setTimeout(() => {
      let filtered = localFoods;

      if (category !== "all") {
        filtered = filtered.filter(f => {
          if (f.category && f.category !== "Other") return f.category === category;
          
          // Fallback Auto Classifier since DB defaults to "Other"
          const n = (f.name || "").toLowerCase();
          if (category === "Fruits" && (n.includes("banana") || n.includes("apple") || n.includes("mango") || n.includes("orange") || n.includes("grapes") || n.includes("papaya") || n.includes("pineapple") || n.includes("watermelon") || n.includes("kiwi") || n.includes("guava") || n.includes("pear") || n.includes("cherry") || n.includes("strawberry") || n.includes("blueberry") || n.includes("pomegranate"))) return true;
          if (category === "Beverages" && (n.includes("tea") || n.includes("coffee") || n.includes("lassi") || n.includes("milk"))) return true;
          if (category === "Dairy" && (n.includes("paneer") || n.includes("milk") || n.includes("doi") || n.includes("shrikhand") || n.includes("kheer") || n.includes("kulfi") || n.includes("sandesh") || n.includes("rasmalai"))) return true;
          if (category === "Vegetables" && (n.includes("salad") || n.includes("tomato") || n.includes("onion") || n.includes("bhindi") || n.includes("gobi") || n.includes("chana") || n.includes("rajma") || n.includes("sprouts"))) return true;
          if (category === "Snacks" && (n.includes("chips") || n.includes("samosa") || n.includes("bhel") || n.includes("puri") || n.includes("tikki") || n.includes("roll") || n.includes("frankie") || n.includes("dabeli") || n.includes("momos") || n.includes("chaat"))) return true;
          if (category === "Protein" && (f.protein >= 15 || n.includes("chicken") || n.includes("egg") || n.includes("fish") || n.includes("beef") || n.includes("mutton") || n.includes("soya") || n.includes("dal") || n.includes("paneer"))) return true;
          if (category === "Carbs" && ((f.carbs && f.carbs >= 30) || n.includes("rice") || n.includes("chapati") || n.includes("roti") || n.includes("naan") || n.includes("dosa") || n.includes("idli") || n.includes("oats") || n.includes("maggi") || n.includes("chowmein") || n.includes("pav") || n.includes("kulcha") || n.includes("bhature") || n.includes("poha") || n.includes("upma") || n.includes("biryani"))) return true;
          
          return false;
        });
      }

      if (query.trim().length >= 2) {
        filtered = filtered.filter((food) => {
          const name = (food.name || "").toLowerCase();
          return name.includes(query.toLowerCase());
        });
      }

      // Dynamic Sorting based on category
      if (category === "Protein") {
        filtered.sort((a, b) => (b.protein || 0) - (a.protein || 0));
      } else if (category === "Carbs") {
        filtered.sort((a, b) => (b.carbs || 0) - (a.carbs || 0));
      } else {
        // Sort alphabetically for others
        filtered.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
      }

      setSearchResults(filtered.slice(0, 50));  
      setIsSearching(false);
    }, 300);
  }, [localFoods]);

  // 03. UPLINK TO UNIT_23 DASHBOARD
  // const handleAddToDashboard = async (food) => {
  //   try {
  //     setAddingFood(true);
  //     const data = {
  //       foodName: food.Name,
  //       calories: Number(food.Calories) || 0,
  //       protein: Number(food.Protein) || 0,
  //       carbs: Number(food.Carbs) || Number(food.Carbohydrates) || 0,
  //       fats: Number(food.Fat) || Number(food.Fats) || 0,
  //     };

  //     // await axios.post("http://localhost:8000/api/dashboard/nutrition", data, {
  //     //   headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
  //     // });

  //     await axiosInstance.post("/dashboard/nutrition", data);

  //     toast.success(`${food.Name} SYNCED TO DASHBOARD`);
  //   } catch (error) {
  //     toast.error("UPLINK_FAILURE");
  //   } finally {
  //     setAddingFood(false);
  //   }
  // };

  const handlePrepareAdd = (food) => {
    setSelectedFoodForQuantity(food);
    setQuantityInput(1);
  };

  const handleConfirmAdd = async () => {
    if (!selectedFoodForQuantity || quantityInput <= 0) return;
    try {
      setAddingFood(true);
      const food = selectedFoodForQuantity;
      const qty = Number(quantityInput);

      await axiosInstance.post("/dashboard/nutrition", {
        foodId: food._id,
        quantity: qty,
      });

      toast.success(`${qty}x ${food.name} SYNCED TO DASHBOARD`);
      
      // Close modal
      setSelectedFoodForQuantity(null);
      setQuantityInput(1);

    } catch (error) {
      console.error("Nutrition Add Error:", error);
      toast.error(error?.response?.data?.message || "UPLINK_FAILURE");
    } finally {
      setAddingFood(false);
    }
  };

  useEffect(() => {
    handleSearch(searchQuery, selectedCategory);
  }, [searchQuery, selectedCategory, handleSearch]);

  return (
    <div className="bg-neutral-950 border border-white/10 p-8 h-full flex flex-col relative font-sans overflow-hidden animate-in fade-in duration-500">
      
      {/* 01. TERMINAL HEADER */}
      <div className="mb-8 border-b border-white/5 pb-6">
        <h1 className="text-4xl font-black italic uppercase tracking-tighter text-white flex items-center gap-3">
          <LuUtensilsCrossed className="text-rose-600" /> Fuel_Analysis
        </h1>
        <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em] mt-1">
          Sector_Jaipur // Unit_23_Terminal
        </p>
      </div>

      <div className="space-y-6 flex-1 flex flex-col">
        {/* CATEGORY FILTER */}
        <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 text-[10px] font-black uppercase tracking-widest transition-all italic border ${
                selectedCategory === cat
                  ? "bg-rose-600 border-rose-600 text-white shadow-[0_0_15px_rgba(225,29,72,0.3)]"
                  : "bg-transparent border-white/10 text-white/40 hover:border-white/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* SEARCH INPUT */}
        <div className="relative">
          <LuSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-rose-600 w-5 h-5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="SCAN_FOR_NUTRITIONAL_DATA..."
            className="w-full pl-14 pr-4 py-5 bg-white/5 border border-white/10 text-white font-bold italic placeholder:text-white/10 focus:outline-none focus:border-rose-600 transition-all text-sm"
          />
        </div>

        {/* 04. LINEAR DATA READOUTS */}
        <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-2">
          {isSearching ? (
            <div className="py-20 flex flex-col items-center opacity-20">
              <LuLoader className="w-10 h-10 animate-spin mb-4 text-rose-600" />
              <p className="text-[10px] font-black uppercase tracking-widest italic">Querying_Records...</p>
            </div>
          ) : searchResults.length > 0 ? (
            searchResults.map((food, index) => (
              <div key={index} className="bg-neutral-900/40 border border-white/5 p-4 flex items-center justify-between group hover:border-rose-600/50 transition-all">
                
                {/* LINEAR FACTOR DISPLAY */}
                <div className="flex-1 flex flex-col md:flex-row md:items-center gap-2 md:gap-8">
                  <h3 className="font-black italic text-white uppercase text-sm tracking-tight w-48 truncate group-hover:text-rose-600 transition-colors">
                    {cleanFoodName(food.name)}
                  </h3>
                  
                  <div className="flex flex-wrap items-center gap-6 border-l border-white/10 pl-4">
                    {/* CALORIES */}
                    <div className="flex items-center gap-1.5">
                      <LuFlame size={12} className="text-rose-500" />
                      <span className="text-[11px] font-black text-white italic">{food.calories}<span className="text-[8px] ml-0.5 opacity-30">C</span></span>
                    </div>

                    {/* PROTEIN */}
                    <div className="flex items-center gap-1.5">
                      <LuDumbbell size={12} className="text-cyan-400" />
                      <span className="text-[11px] font-black text-white italic">{food.protein}<span className="text-[8px] ml-0.5 opacity-30">P</span></span>
                    </div>

                    {/* FATS */}
                    <div className="flex items-center gap-1.5">
                      <div className="text-[8px] font-black text-yellow-500 border border-yellow-500/30 px-1 italic leading-none">F</div>
                      <span className="text-[11px] font-black text-white italic">{food.fats }<span className="text-[8px] ml-0.5 opacity-30">G</span></span>
                    </div>

                    {/* CARBS */}
                    <div className="flex items-center gap-1.5">
                      <div className="text-[8px] font-black text-sky-400 border border-sky-400/30 px-1 italic leading-none">C</div>
                      <span className="text-[11px] font-black text-white italic">{food.carbs}<span className="text-[8px] ml-0.5 opacity-30">G</span></span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => handlePrepareAdd(food)}
                  disabled={addingFood}
                  className="ml-4 p-2 bg-white/5 hover:bg-rose-600 text-white transition-all group shrink-0 border border-white/5"
                >
                  <LuPlus className="group-hover:scale-110 transition-transform" />
                </button>
              </div>
            ))
          ) : (
            <div className="py-20 text-center opacity-20">
              <p className="text-[10px] font-black uppercase tracking-[0.4em]">Zero_Matches_In_Archive</p>
            </div>
          )}
        </div>
      </div>

      {/* QUANTITY OVERLAY MODAL */}
      {selectedFoodForQuantity && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="bg-neutral-900 border border-rose-600/50 p-6 max-w-sm w-full relative">
            <button
              onClick={() => setSelectedFoodForQuantity(null)}
              className="absolute top-4 right-4 text-white/40 hover:text-white"
            >
              <LuX className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-black italic uppercase text-white mb-2 pr-6">
              {cleanFoodName(selectedFoodForQuantity.name)}
            </h2>
            <p className="text-[10px] font-black tracking-widest text-rose-500 uppercase mb-6">
              Specify_Quantity (Base: {extractBaseUnit(selectedFoodForQuantity.name)})
            </p>
            
            {/* Dynamic macros preview */}
            <div className="grid grid-cols-4 gap-2 mb-6 bg-black border border-white/10 p-3">
              <div className="text-center">
                <p className="text-[8px] font-black text-rose-500 mb-1">CAL</p>
                <p className="text-sm font-black italic text-white">{Math.round(selectedFoodForQuantity.calories * (quantityInput || 0))}</p>
              </div>
              <div className="text-center">
                <p className="text-[8px] font-black text-white/40 mb-1">PRO</p>
                <p className="text-sm font-black italic text-white">{Math.round(selectedFoodForQuantity.protein * (quantityInput || 0))}g</p>
              </div>
              <div className="text-center">
                <p className="text-[8px] font-black text-white/40 mb-1">CRB</p>
                <p className="text-sm font-black italic text-white">{Math.round(selectedFoodForQuantity.carbs * (quantityInput || 0))}g</p>
              </div>
              <div className="text-center">
                <p className="text-[8px] font-black text-white/40 mb-1">FAT</p>
                <p className="text-sm font-black italic text-white">{Math.round(selectedFoodForQuantity.fats * (quantityInput || 0))}g</p>
              </div>
            </div>

            <div className="mb-6">
              <label className="text-[10px] font-black text-white/40 uppercase mb-2 block">
                Multiplier x {extractBaseUnit(selectedFoodForQuantity.name)}
              </label>
              <input
                type="number"
                min="1"
                step="1"
                value={quantityInput}
                onChange={(e) => setQuantityInput(e.target.value === "" ? "" : parseInt(e.target.value, 10) || 0)}
                className="w-full bg-black border border-white/20 text-white font-bold p-3 focus:outline-none focus:border-rose-600"
              />
            </div>
            <button
              onClick={handleConfirmAdd}
              disabled={addingFood}
              className="w-full bg-rose-600 text-white font-black italic uppercase p-3 hover:bg-white hover:text-black transition-all flex justify-center items-center gap-2"
            >
              {addingFood ? <LuLoader className="animate-spin" /> : <LuPlus />}
              Initialize_Action
            </button>
          </div>
        </div>
      )}

      {/* FOOTER: SYSTEM STATUS */}
      <footer className="mt-8 pt-6 border-t border-white/5 opacity-10 flex justify-between items-center">
        <p className="text-[8px] font-black text-white uppercase tracking-[0.5em]">AlphaFit_v1.0.4 // Node: Jaipur_Kartavya</p>
        <div className="flex gap-1">
            <div className="w-1 h-1 bg-rose-600 rounded-full animate-pulse" />
            <div className="w-1 h-1 bg-rose-600 rounded-full animate-pulse delay-150" />
        </div>
      </footer>
    </div>
  );
}