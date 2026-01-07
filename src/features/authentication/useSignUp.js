import { useMutation } from "@tanstack/react-query";
import { signUp as signUpApi } from "../../services/apiAuth";
import toast from "react-hot-toast";

export function useSignUp() {
  const { mutate: signUp, isPending: isSigningUp } = useMutation({
    mutationFn: signUpApi,

    onSuccess: () => {
      toast.success(
        "New user created successfully. Please verify the account from the user's email address"
      );
    },

    onError: (err) => toast.err(err.message),
  });

  return { signUp, isSigningUp };
}
