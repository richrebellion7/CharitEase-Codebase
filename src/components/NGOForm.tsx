
import { useState } from "react";
import { useCharitEase } from "@/context/CharitEaseContext";
import { useToast } from "@/components/ui/use-toast";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "react-router-dom";

const NGOForm = () => {
  const { addNGO } = useCharitEase();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    cause: "",
    location: "",
    campaignTitle: "",
    target: 50000,
    description: "",
    imageUrl: "https://images.unsplash.com/photo-1559027615-cd4628902d4a",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "target" ? Number(value) : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Validate form
    if (!formData.name || !formData.cause || !formData.location || !formData.campaignTitle) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

    // Add NGO
    addNGO(formData);
    
    toast({
      title: "NGO Registration Successful",
      description: "Your organization has been registered successfully!",
    });

    // Reset form
    setFormData({
      name: "",
      cause: "",
      location: "",
      campaignTitle: "",
      target: 50000,
      description: "",
      imageUrl: "https://images.unsplash.com/photo-1559027615-cd4628902d4a",
    });
    
    setIsSubmitting(false);
    
    // Redirect to home page after a short delay
    setTimeout(() => navigate("/"), 1500);
  };

  return (
    <div className="w-full max-w-3xl mx-auto p-4">
      <Card className="p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-charit-dark">Register Your NGO</h1>
          <p className="text-gray-500">Fill out the form below to register your organization</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-medium">
                NGO Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="name"
                name="name"
                placeholder="Enter organization name"
                value={formData.name}
                onChange={handleChange}
                className="input-field"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="cause" className="text-sm font-medium">
                Cause <span className="text-red-500">*</span>
              </Label>
              <select
                id="cause"
                name="cause"
                value={formData.cause}
                onChange={handleChange}
                className="input-field"
                required
              >
                <option value="">Select a cause</option>
                <option value="Education">Education</option>
                <option value="Health">Health</option>
                <option value="Environment">Environment</option>
                <option value="Animal Welfare">Animal Welfare</option>
                <option value="Poverty">Poverty</option>
                <option value="Women Empowerment">Women Empowerment</option>
                <option value="Children">Children</option>
                <option value="Elderly Care">Elderly Care</option>
                <option value="Disaster Relief">Disaster Relief</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="location" className="text-sm font-medium">
                Location <span className="text-red-500">*</span>
              </Label>
              <Input
                id="location"
                name="location"
                placeholder="City, State"
                value={formData.location}
                onChange={handleChange}
                className="input-field"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="target" className="text-sm font-medium">
                Target Amount (₹)
              </Label>
              <Input
                id="target"
                name="target"
                type="number"
                min="1000"
                step="1000"
                placeholder="50000"
                value={formData.target}
                onChange={handleChange}
                className="input-field"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="campaignTitle" className="text-sm font-medium">
              Campaign Title <span className="text-red-500">*</span>
            </Label>
            <Input
              id="campaignTitle"
              name="campaignTitle"
              placeholder="Enter campaign title"
              value={formData.campaignTitle}
              onChange={handleChange}
              className="input-field"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-sm font-medium">
              Campaign Description
            </Label>
            <Textarea
              id="description"
              name="description"
              placeholder="Describe your campaign and how the funds will be used"
              rows={4}
              value={formData.description}
              onChange={handleChange}
              className="input-field"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="imageUrl" className="text-sm font-medium">
              Image URL (Optional)
            </Label>
            <Input
              id="imageUrl"
              name="imageUrl"
              placeholder="https://example.com/image.jpg"
              value={formData.imageUrl}
              onChange={handleChange}
              className="input-field"
            />
          </div>

          <div className="flex justify-end">
            <Button 
              type="submit" 
              className="btn-primary" 
              disabled={isSubmitting}
            >
              {isSubmitting ? "Registering..." : "Register NGO"}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default NGOForm;
