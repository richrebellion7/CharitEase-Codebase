import { useState } from "react";
import { useCharitEase } from "@/context/CharitEaseContext";
import { useToast } from "@/components/ui/use-toast";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useNavigate } from "react-router-dom";
import { Shield, Lock, Upload, CheckCircle, FileText, AlertCircle } from "lucide-react";

interface FormData {
  // Step 1: Basic Information
  name: string;
  cause: string;
  location: string;
  target: number;
  
  // Step 2: Legal Verification
  ngoId: string;
  certificate12A: File | null;
  certificate80G: File | null;
  otherDocuments: File | null;
  
  // Step 3: Campaign Details
  campaignTitle: string;
  description: string;
  campaignImage: File | null;
  
  // Step 4: Transparency Checklist
  quarterlyReports: boolean;
  impactMedia: boolean;
  publicUpdates: boolean;
}

const NGOOnboarding = () => {
  const { addNGO } = useCharitEase();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState<FormData>({
    name: "",
    cause: "",
    location: "",
    target: 50000,
    ngoId: "",
    certificate12A: null,
    certificate80G: null,
    otherDocuments: null,
    campaignTitle: "",
    description: "",
    campaignImage: null,
    quarterlyReports: false,
    impactMedia: false,
    publicUpdates: false,
  });

  const totalSteps = 5;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === "target" ? Number(value) : value,
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, fieldName: keyof FormData) => {
    const file = e.target.files?.[0] || null;
    setFormData(prev => ({
      ...prev,
      [fieldName]: file,
    }));
  };

  const handleCheckboxChange = (fieldName: keyof FormData, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      [fieldName]: checked,
    }));
  };

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        return !!(formData.name && formData.cause && formData.location);
      case 2:
        return !!(formData.ngoId && formData.certificate12A && formData.certificate80G);
      case 3:
        return !!(formData.campaignTitle && formData.description);
      case 4:
        return formData.quarterlyReports && formData.impactMedia && formData.publicUpdates;
      default:
        return true;
    }
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, totalSteps));
    } else {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields before proceeding",
        variant: "destructive",
      });
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    
    // Convert form data for NGO creation
    const ngoData = {
      name: formData.name,
      cause: formData.cause,
      location: formData.location,
      campaignTitle: formData.campaignTitle,
      target: formData.target,
      description: formData.description,
      imageUrl: "https://images.unsplash.com/photo-1559027615-cd4628902d4a", // Placeholder
    };

    addNGO(ngoData);
    
    toast({
      title: "Application Submitted Successfully",
      description: "Your NGO application has been submitted for manual review. You'll hear back within 3-5 working days.",
    });

    setIsSubmitting(false);
    setTimeout(() => navigate("/"), 2000);
  };

  const getStepIcon = (step: number) => {
    if (step < currentStep) return <CheckCircle className="w-5 h-5 text-green-500" />;
    if (step === currentStep) return <div className="w-5 h-5 bg-charit-primary rounded-full" />;
    return <div className="w-5 h-5 bg-gray-300 rounded-full" />;
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <Shield className="w-12 h-12 text-charit-primary mx-auto mb-2" />
              <h2 className="text-2xl font-bold text-charit-dark">Basic NGO Information</h2>
              <p className="text-gray-600">Let's start with your organization's basic details</p>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="name" className="text-sm font-medium">
                  NGO Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Enter your organization's full name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="cause" className="text-sm font-medium">
                  Primary Cause <span className="text-red-500">*</span>
                </Label>
                <select
                  id="cause"
                  name="cause"
                  value={formData.cause}
                  onChange={handleInputChange}
                  className="mt-1 w-full p-2 border rounded-md focus:ring-2 focus:ring-charit-primary/50"
                >
                  <option value="">Select your primary cause</option>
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="location" className="text-sm font-medium">
                    Location <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="location"
                    name="location"
                    placeholder="City, State"
                    value={formData.location}
                    onChange={handleInputChange}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="target" className="text-sm font-medium">
                    Target Amount (₹)
                  </Label>
                  <Input
                    id="target"
                    name="target"
                    type="number"
                    min="10000"
                    step="1000"
                    placeholder="50000"
                    value={formData.target}
                    onChange={handleInputChange}
                    className="mt-1"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <Lock className="w-12 h-12 text-charit-primary mx-auto mb-2" />
              <h2 className="text-2xl font-bold text-charit-dark">Legal Verification</h2>
              <p className="text-gray-600">Upload your legal documents for verification</p>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="ngoId" className="text-sm font-medium flex items-center gap-2">
                  NGO Darpan ID <span className="text-red-500">*</span>
                  <span className="text-gray-400 text-xs">(Mandatory government-issued ID)</span>
                  <AlertCircle className="w-4 h-4 text-gray-400" />
                </Label>
                <Input
                  id="ngoId"
                  name="ngoId"
                  placeholder="Enter your NGO Darpan ID"
                  value={formData.ngoId}
                  onChange={handleInputChange}
                  className="mt-1"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">
                    12A Certificate <span className="text-red-500">*</span>
                  </Label>
                  <div className="mt-1 border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={(e) => handleFileChange(e, 'certificate12A')}
                      className="hidden"
                      id="certificate12A"
                    />
                    <label htmlFor="certificate12A" className="cursor-pointer text-sm text-gray-600">
                      {formData.certificate12A ? formData.certificate12A.name : "Upload 12A Certificate (PDF)"}
                    </label>
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium">
                    80G Certificate <span className="text-red-500">*</span>
                  </Label>
                  <div className="mt-1 border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={(e) => handleFileChange(e, 'certificate80G')}
                      className="hidden"
                      id="certificate80G"
                    />
                    <label htmlFor="certificate80G" className="cursor-pointer text-sm text-gray-600">
                      {formData.certificate80G ? formData.certificate80G.name : "Upload 80G Certificate (PDF)"}
                    </label>
                  </div>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium">Other Documents (Optional)</Label>
                <div className="mt-1 border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                  <FileText className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={(e) => handleFileChange(e, 'otherDocuments')}
                    className="hidden"
                    id="otherDocuments"
                  />
                  <label htmlFor="otherDocuments" className="cursor-pointer text-sm text-gray-600">
                    {formData.otherDocuments ? formData.otherDocuments.name : "Upload additional documents (PDF)"}
                  </label>
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <FileText className="w-12 h-12 text-charit-primary mx-auto mb-2" />
              <h2 className="text-2xl font-bold text-charit-dark">Campaign Details</h2>
              <p className="text-gray-600">Tell us about your campaign</p>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="campaignTitle" className="text-sm font-medium">
                  Campaign Title <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="campaignTitle"
                  name="campaignTitle"
                  placeholder="Enter your campaign title"
                  value={formData.campaignTitle}
                  onChange={handleInputChange}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="description" className="text-sm font-medium">
                  Campaign Description <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="description"
                  name="description"
                  placeholder="Describe your campaign and how the funds will be used"
                  rows={4}
                  value={formData.description}
                  onChange={handleInputChange}
                  className="mt-1"
                />
              </div>

              <div>
                <Label className="text-sm font-medium">Campaign Image</Label>
                <div className="mt-1 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange(e, 'campaignImage')}
                    className="hidden"
                    id="campaignImage"
                  />
                  <label htmlFor="campaignImage" className="cursor-pointer text-sm text-gray-600">
                    {formData.campaignImage ? formData.campaignImage.name : "Upload campaign image"}
                  </label>
                </div>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <Shield className="w-12 h-12 text-charit-primary mx-auto mb-2" />
              <h2 className="text-2xl font-bold text-charit-dark">Transparency Checklist</h2>
              <p className="text-gray-600">Commit to transparency and accountability</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Checkbox
                  id="quarterlyReports"
                  checked={formData.quarterlyReports}
                  onCheckedChange={(checked) => handleCheckboxChange('quarterlyReports', checked as boolean)}
                />
                <label htmlFor="quarterlyReports" className="text-sm font-medium cursor-pointer">
                  I agree to submit quarterly impact reports showing how funds are being used
                </label>
              </div>

              <div className="flex items-start space-x-3">
                <Checkbox
                  id="impactMedia"
                  checked={formData.impactMedia}
                  onCheckedChange={(checked) => handleCheckboxChange('impactMedia', checked as boolean)}
                />
                <label htmlFor="impactMedia" className="text-sm font-medium cursor-pointer">
                  I will include proof-of-impact media (photos/videos) in my updates
                </label>
              </div>

              <div className="flex items-start space-x-3">
                <Checkbox
                  id="publicUpdates"
                  checked={formData.publicUpdates}
                  onCheckedChange={(checked) => handleCheckboxChange('publicUpdates', checked as boolean)}
                />
                <label htmlFor="publicUpdates" className="text-sm font-medium cursor-pointer">
                  I consent to public display of campaign updates and impact reports
                </label>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
              <div className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium text-blue-900">
                  Transparency builds trust with donors and ensures accountability
                </span>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-2" />
              <h2 className="text-2xl font-bold text-charit-dark">Review & Submit</h2>
              <p className="text-gray-600">Review your information before submitting</p>
            </div>

            <div className="space-y-4">
              <Card className="p-4">
                <h3 className="font-semibold mb-2">Basic Information</h3>
                <div className="text-sm text-gray-600 space-y-1">
                  <p><strong>NGO Name:</strong> {formData.name}</p>
                  <p><strong>Cause:</strong> {formData.cause}</p>
                  <p><strong>Location:</strong> {formData.location}</p>
                  <p><strong>Target Amount:</strong> ₹{formData.target.toLocaleString()}</p>
                </div>
              </Card>

              <Card className="p-4">
                <h3 className="font-semibold mb-2">Legal Verification</h3>
                <div className="text-sm text-gray-600 space-y-1">
                  <p><strong>NGO Darpan ID:</strong> {formData.ngoId}</p>
                  <p><strong>12A Certificate:</strong> {formData.certificate12A ? '✓ Uploaded' : '✗ Not uploaded'}</p>
                  <p><strong>80G Certificate:</strong> {formData.certificate80G ? '✓ Uploaded' : '✗ Not uploaded'}</p>
                </div>
              </Card>

              <Card className="p-4">
                <h3 className="font-semibold mb-2">Campaign Details</h3>
                <div className="text-sm text-gray-600 space-y-1">
                  <p><strong>Campaign Title:</strong> {formData.campaignTitle}</p>
                  <p><strong>Description:</strong> {formData.description.substring(0, 100)}...</p>
                </div>
              </Card>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <AlertCircle className="w-5 h-5 text-yellow-600" />
                  <span className="text-sm font-medium text-yellow-900">
                    Your application will be manually reviewed by the CharitEase team within 3–5 working days.
                  </span>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-3xl mx-auto px-4">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {Array.from({ length: totalSteps }, (_, i) => (
              <div key={i} className="flex items-center">
                <div className="flex items-center space-x-2">
                  {getStepIcon(i + 1)}
                  <span className={`text-sm font-medium ${i + 1 <= currentStep ? 'text-charit-primary' : 'text-gray-400'}`}>
                    Step {i + 1}
                  </span>
                </div>
                {i < totalSteps - 1 && (
                  <div className={`w-12 h-0.5 mx-4 ${i + 1 < currentStep ? 'bg-charit-primary' : 'bg-gray-300'}`} />
                )}
              </div>
            ))}
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-charit-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        {/* Form Content */}
        <Card className="p-8">
          {renderStep()}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 pt-6 border-t">
            <Button
              type="button"
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 1}
              className="px-6"
            >
              Previous
            </Button>

            {currentStep < totalSteps ? (
              <Button
                type="button"
                onClick={nextStep}
                className="btn-primary px-6"
              >
                Next Step
              </Button>
            ) : (
              <Button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="btn-primary px-6"
              >
                {isSubmitting ? "Submitting..." : "Submit for Review"}
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default NGOOnboarding;
