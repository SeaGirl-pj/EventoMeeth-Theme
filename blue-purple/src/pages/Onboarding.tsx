import { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Calendar, Check, Briefcase, Target, Users, MapPin } from 'lucide-react';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';

interface OnboardingProps {
  onComplete: () => void;
}

export function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(1);
  const [profileData, setProfileData] = useState({
    role: '',
    company: '',
    location: '',
    bio: '',
    interests: [] as string[],
    goals: [] as string[],
  });

  const totalSteps = 4;
  const progress = (step / totalSteps) * 100;

  const roles = [
    'Event Manager',
    'Exhibition Director',
    'Trade Show Coordinator',
    'Marketing Specialist',
    'Sales Representative',
    'Booth Designer',
    'Venue Manager',
    'Other',
  ];

  const interests = [
    'Technology',
    'Healthcare',
    'Finance',
    'Education',
    'Retail',
    'Food & Beverage',
    'Automotive',
    'Fashion',
    'Real Estate',
    'Sports',
    'Entertainment',
    'Sustainability',
  ];

  const goals = [
    'Find business partners',
    'Discover events',
    'Expand my network',
    'Learn industry trends',
    'Find vendors/suppliers',
    'Promote my business',
  ];

  const toggleSelection = (field: 'interests' | 'goals', value: string) => {
    setProfileData(prev => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter(item => item !== value)
        : [...prev[field], value],
    }));
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#4fc4cf]/10 via-white to-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#4fc4cf]">
              <Calendar className="h-8 w-8 text-white" />
            </div>
            <span className="text-3xl text-black">EventoMeet</span>
          </div>
          <h1 className="mb-2 text-black">Complete Your Profile</h1>
          <p className="text-gray-500">Help us personalize your experience</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Step {step} of {totalSteps}</span>
            <span className="text-sm text-[#7539bf]">{Math.round(progress)}% complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Steps Content */}
        <Card className="p-8 lg:p-12 rounded-3xl shadow-2xl">
          {/* Step 1: Role & Company */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#4fc4cf]/10">
                  <Briefcase className="h-6 w-6 text-[#7539bf]" />
                </div>
                <div>
                  <h2 className="text-black">Professional Information</h2>
                  <p className="text-gray-500">Tell us about your role</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <Label className="mb-3 block">What's your role?</Label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {roles.map((role) => (
                      <Button
                        key={role}
                        type="button"
                        variant={profileData.role === role ? 'default' : 'outline'}
                        className={`rounded-xl justify-start ${
                          profileData.role === role
                            ? 'bg-[#4fc4cf] text-white'
                            : ''
                        }`}
                        onClick={() => setProfileData(prev => ({ ...prev, role }))}
                      >
                        {profileData.role === role && <Check className="mr-2 h-4 w-4" />}
                        {role}
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="company">Company</Label>
                    <Input
                      id="company"
                      placeholder="Your Company Name"
                      value={profileData.company}
                      onChange={(e) => setProfileData(prev => ({ ...prev, company: e.target.value }))}
                      className="rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <Input
                        id="location"
                        placeholder="City, Country"
                        value={profileData.location}
                        onChange={(e) => setProfileData(prev => ({ ...prev, location: e.target.value }))}
                        className="pl-10 rounded-xl"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Bio */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#4fc4cf]/10">
                  <Users className="h-6 w-6 text-[#7539bf]" />
                </div>
                <div>
                  <h2 className="text-black">About You</h2>
                  <p className="text-gray-500">Share your professional background</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="bio">Professional Bio</Label>
                  <Textarea
                    id="bio"
                    placeholder="Tell the community about your experience, expertise, and what you're looking for..."
                    value={profileData.bio}
                    onChange={(e) => setProfileData(prev => ({ ...prev, bio: e.target.value }))}
                    className="rounded-xl min-h-[150px]"
                  />
                  <p className="text-sm text-gray-500">{profileData.bio.length}/500 characters</p>
                </div>

                <div className="bg-gray-50 p-4 rounded-xl">
                  <h4 className="mb-2 text-black">💡 Tips for a great bio:</h4>
                  <ul className="space-y-1 text-sm text-gray-600">
                    <li>• Highlight your key achievements</li>
                    <li>• Mention your areas of expertise</li>
                    <li>• Share what makes you unique</li>
                    <li>• Keep it professional but personable</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Interests */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#4fc4cf]/10">
                  <Target className="h-6 w-6 text-[#7539bf]" />
                </div>
                <div>
                  <h2 className="text-black">Industry Interests</h2>
                  <p className="text-gray-500">Select industries you're interested in (min. 3)</p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {interests.map((interest) => (
                  <Badge
                    key={interest}
                    variant={profileData.interests.includes(interest) ? 'default' : 'outline'}
                    className={`cursor-pointer rounded-xl p-3 justify-center transition-all ${
                      profileData.interests.includes(interest)
                        ? 'bg-[#4fc4cf] text-white hover:bg-[#4fc4cf]/90'
                        : 'hover:border-[#4fc4cf]'
                    }`}
                    onClick={() => toggleSelection('interests', interest)}
                  >
                    {profileData.interests.includes(interest) && <Check className="mr-2 h-4 w-4" />}
                    {interest}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Goals */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#4fc4cf]/10">
                  <Target className="h-6 w-6 text-[#7539bf]" />
                </div>
                <div>
                  <h2 className="text-black">Your Goals</h2>
                  <p className="text-gray-500">What do you want to achieve on EventoMeet?</p>
                </div>
              </div>

              <div className="space-y-3">
                {goals.map((goal) => (
                  <Card
                    key={goal}
                    className={`p-4 rounded-xl cursor-pointer transition-all ${
                      profileData.goals.includes(goal)
                        ? 'border-[#4fc4cf] bg-[#4fc4cf]/5'
                        : 'hover:border-[#4fc4cf]/50'
                    }`}
                    onClick={() => toggleSelection('goals', goal)}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-black">{goal}</span>
                      <div
                        className={`h-6 w-6 rounded-full border-2 flex items-center justify-center ${
                          profileData.goals.includes(goal)
                            ? 'bg-[#4fc4cf] border-[#4fc4cf]'
                            : 'border-gray-300'
                        }`}
                      >
                        {profileData.goals.includes(goal) && (
                          <Check className="h-4 w-4 text-white" />
                        )}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              <div className="bg-gradient-to-r from-[#4fc4cf]/10 to-[#4fc4cf]/5 p-6 rounded-2xl mt-6">
                <h3 className="mb-2 text-black">🎉 You're all set!</h3>
                <p className="text-gray-600">
                  Click "Complete" to start connecting with professionals in the events industry.
                </p>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
            <Button
              type="button"
              variant="outline"
              onClick={handleBack}
              disabled={step === 1}
              className="rounded-xl"
            >
              Back
            </Button>
            <Button
              type="button"
              onClick={handleNext}
              className="rounded-xl bg-[#4fc4cf] text-white hover:bg-[#4fc4cf]/90"
            >
              {step === totalSteps ? 'Complete' : 'Next'}
            </Button>
          </div>
        </Card>

        {/* Skip Option */}
        <div className="text-center mt-6">
          <button onClick={onComplete} className="text-gray-500 hover:text-gray-700 text-sm">
            Skip for now
          </button>
        </div>
      </div>
    </div>
  );
}
