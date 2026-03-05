// import {
//     ImageKitAbortError,
//     ImageKitInvalidRequestError,
//     ImageKitServerError,
//     ImageKitUploadNetworkError,
//     upload,
// } from "@imagekit/react";
// import { useRef, useState } from "react";


// const Upload = () => {
//     // State to keep track of the current upload progress (percentage)
//     const [progress, setProgress] = useState(0);

//     // Create a ref for the file input element to access its files easily
//     const fileInputRef = useRef<HTMLInputElement>(null);

//     // Create an AbortController instance to provide an option to cancel the upload if needed.
//     const abortController = new AbortController();

  
//     const authenticator = async () => {
//         try {
            
//             const response = await fetch("/auth");
//             if (!response.ok) {
               
//                 const errorText = await response.text();
//                 throw new Error(`Request failed with status ${response.status}: ${errorText}`);
//             }

//             // Parse and destructure the response JSON for upload credentials.
//             const data = await response.json();
//             const { signature, expire, token, publicKey } = data;
//             return { signature, expire, token, publicKey };
//         } catch (error) {
//             // Log the original error for debugging before rethrowing a new error.
//             console.error("Authentication error:", error);
//             throw new Error("Authentication request failed"); 
//         }
//     };

  
//     const handleUpload = async () => {
//         // Access the file input element using the ref
//         const fileInput = fileInputRef.current;
//         if (!fileInput || !fileInput.files || fileInput.files.length === 0) {
//             alert("Please select a file to upload");
//             return;
//         }

//         // Extract the first file from the file input
//         const file = fileInput.files[0];

//         // Retrieve authentication parameters for the upload.
//         let authParams;
//         try {
//             authParams = await authenticator();
//         } catch (authError) {
//             console.error("Failed to authenticate for upload:", authError);
//             return;
//         }
//         const { signature, expire, token, publicKey } = authParams;

//         // Call the ImageKit SDK upload function with the required parameters and callbacks.
//         try {
//             const uploadResponse = await upload({
//                 // Authentication parameters
//                 expire,
//                 token,
//                 signature,
//                 publicKey,
//                 file,
//                 fileName: file.name, // Optionally set a custom file name
//                 // Progress callback to update upload progress state
//                 onProgress: (event) => {
//                     setProgress((event.loaded / event.total) * 100);
//                 },
//                 // Abort signal to allow cancellation of the upload if needed.
//                 abortSignal: abortController.signal,
//             });
//             console.log("Upload response:", uploadResponse);
//         } catch (error) {
//             // Handle specific error types provided by the ImageKit SDK.
//             if (error instanceof ImageKitAbortError) {
//                 console.error("Upload aborted:", error.reason);
//             } else if (error instanceof ImageKitInvalidRequestError) {
//                 console.error("Invalid request:", error.message);
//             } else if (error instanceof ImageKitUploadNetworkError) {
//                 console.error("Network error:", error.message);
//             } else if (error instanceof ImageKitServerError) {
//                 console.error("Server error:", error.message);
//             } else {
//                 // Handle any other errors that may occur.
//                 console.error("Upload error:", error);
//             }
//         }
//     };

//     return (
//         <>
//             {/* File input element using React ref */}
//             <input type="file" ref={fileInputRef} />
//             {/* Button to trigger the upload process */}
//             <button type="button" onClick={handleUpload}>
//                 Upload file
//             </button>
//             <br />
//             {/* Display the current upload progress */}
//             Upload progress: <progress value={progress} max={100}></progress>
//         </>
//     );
// };

// // const authenticator = async () => {
// //   const response = await fetch("http://localhost:3000/api/upload");
// //   if (!response.ok) {
// //     const errorText = await response.text();
// //     throw new Error(`Request failed with status ${response.status}: ${errorText}`);
// //   }
// //   const data = await response.json();
// //   const { signature, expire, token } = data;
// //   return { signature, expire, token };
// // };

// // const Upload = () => {
// //   const onError = (err) => console.error("Upload Error:", err);
// //   const onSuccess = (res) => console.log("✅ Upload Success:", res);
// //   const onUploadProgress = (progress) => console.log("Progress:", progress);
// //   const onUploadStart = (evt) => console.log("Start:", evt);

// //   return (
// //     <ImageKitProvider
// //       publicKey={publicKey}
// //       urlEndpoint={urlEndpoint}
// //       authenticator={authenticator}
// //     >
// //       <div style={{ padding: "20px", textAlign: "center", color: "#fff" }}>
// //         <h3>Upload Image</h3>
// //         { /* Using IKUpload if available in your version */ }
// //         <IKUpload
// //           fileName="test-image.png"
// //           useUniqueFileName={true}
// //           onError={onError}
// //           onSuccess={onSuccess}
// //           onUploadProgress={onUploadProgress}
// //           onUploadStart={onUploadStart}
// //         />
// //       </div>
// //     </ImageKitProvider>
// //   );
// // };

// export default Upload;
