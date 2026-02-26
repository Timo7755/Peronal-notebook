import { ActivityIcon } from "lucide-react";

const RateLimited = () => {
  return (
    <div className="fixed inset-0 bg-base-100/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-base-200 p-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-primary text-center">
          Rate Limited
        </h2>
        <p className="text-sm text-base-content/80">
          You have exceeded the rate limit. Please try again later.
        </p>
        <ActivityIcon className="size-20 text-primary mx-auto" />
      </div>
    </div>
  );
};

export default RateLimited;
