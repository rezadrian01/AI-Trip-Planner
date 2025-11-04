"use client";

import { useState } from "react";
import { Plane, Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Skeleton } from "@/components/ui/skeleton";

interface TripDay {
  title: string;
  description: string;
  tips: string;
}

interface FormData {
  destination: string;
  duration: string;
  budget: string;
  interests: string[];
}

export default function Home() {
  const [formData, setFormData] = useState<FormData>({
    destination: "",
    duration: "",
    budget: "Medium",
    interests: [],
  });
  const [loading, setLoading] = useState(false);
  const [itinerary, setItinerary] = useState<TripDay[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const interestOptions = [
    { id: "nature", label: "Nature" },
    { id: "culture", label: "Culture" },
    { id: "food", label: "Food" },
    { id: "adventure", label: "Adventure" },
    { id: "shopping", label: "Shopping" },
  ];

  const handleInterestChange = (interestId: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      interests: checked
        ? [...prev.interests, interestId]
        : prev.interests.filter((i) => i !== interestId),
    }));
  };

  const generateItinerary = async () => {
    // Validation
    if (!formData.destination.trim()) {
      setError("Please enter a destination");
      return;
    }
    if (!formData.duration || parseInt(formData.duration) < 1) {
      setError("Please enter a valid duration");
      return;
    }
    if (formData.interests.length === 0) {
      setError("Please select at least one interest");
      return;
    }

    setError(null);
    setLoading(true);
    setItinerary(null);

    try {
      // Call backend API instead of directly calling Gemini API
      const response = await fetch("/api/generate-itinerary", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          destination: formData.destination,
          duration: formData.duration,
          budget: formData.budget,
          interests: formData.interests,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to generate itinerary");
      }

      const data = await response.json();
      setItinerary(data.itinerary);
    } catch (err) {
      console.error("Error generating itinerary:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Failed to generate itinerary. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }; return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-teal-50">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Plane className="w-10 h-10 text-[#00BFA6]" />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              Plan Your Perfect Trip with AI ✈️
            </h1>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Describe your travel preferences and let Gemini create your personalized itinerary.
          </p>
        </div>

        {/* Trip Form */}
        <Card className="mb-8 shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl">Trip Details</CardTitle>
            <CardDescription>
              Fill in your travel preferences to generate a custom itinerary
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="destination">Destination</Label>
                <Input
                  id="destination"
                  placeholder="e.g., Paris, France"
                  value={formData.destination}
                  onChange={(e) =>
                    setFormData({ ...formData, destination: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="duration">Duration (days)</Label>
                <Input
                  id="duration"
                  type="number"
                  min="1"
                  max="30"
                  placeholder="e.g., 7"
                  value={formData.duration}
                  onChange={(e) =>
                    setFormData({ ...formData, duration: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="budget">Budget</Label>
              <Select
                id="budget"
                value={formData.budget}
                onChange={(e) =>
                  setFormData({ ...formData, budget: e.target.value })
                }
              >
                <option value="Low">Low - Budget-friendly</option>
                <option value="Medium">Medium - Comfortable</option>
                <option value="High">High - Luxury</option>
              </Select>
            </div>

            <div className="space-y-3">
              <Label>Interests</Label>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {interestOptions.map((interest) => (
                  <Checkbox
                    key={interest.id}
                    id={interest.id}
                    label={interest.label}
                    checked={formData.interests.includes(interest.id)}
                    onChange={(e) =>
                      handleInterestChange(interest.id, e.target.checked)
                    }
                  />
                ))}
              </div>
            </div>

            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-md text-red-800 text-sm">
                {error}
              </div>
            )}

            <Button
              onClick={generateItinerary}
              disabled={loading}
              className="w-full"
              size="lg"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Generating Your Perfect Trip...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Generate Plan
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Loading State */}
        {loading && (
          <div className="space-y-4 mb-8">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <CardHeader>
                  <Skeleton className="h-6 w-3/4" />
                </CardHeader>
                <CardContent className="space-y-3">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                  <Skeleton className="h-4 w-4/6" />
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Result Display */}
        {itinerary && itinerary.length > 0 && (
          <div className="space-y-4 mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Sparkles className="w-8 h-8 text-[#00BFA6]" />
              Your Personalized Itinerary
            </h2>
            {itinerary.map((day, index) => (
              <Card
                key={index}
                className="transform transition-all duration-300 hover:scale-[1.02] hover:shadow-xl animate-in fade-in slide-in-from-bottom-4"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader className="bg-gradient-to-r from-[#00BFA6]/10 to-teal-50">
                  <CardTitle className="text-xl text-[#00BFA6]">
                    {day.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Activities</h4>
                    <p className="text-gray-700 leading-relaxed">
                      {day.description}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-gray-100">
                    <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                      💡 Travel Tips
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {day.tips}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 mt-16">
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-gray-600 flex items-center justify-center gap-2">
            Powered by Gemini AI
            <Sparkles className="w-4 h-4 text-[#00BFA6]" />
          </p>
        </div>
      </footer>
    </div>
  );
}
