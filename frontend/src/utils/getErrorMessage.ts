export function getErrorMessage(error: unknown): string {
  if (!error) return "An error occurred. Please try again.";

  const err = error as any;

  // Axios error with response data
  if (err?.response?.data?.message) {
    return err.response.data.message;
  }

  // Axios error with statusText
  if (err?.response?.statusText) {
    return err.response.statusText;
  }

  // Standard error message
  if (err?.message) {
    return err.message;
  }

  // Fallback
  return "An error occurred. Please try again.";
}
