import { useEffect } from 'react';
import { Shield, Eye, Lock, Users, Database, Globe, CheckCircle, Mail, Phone } from 'lucide-react';

const Privacy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Shield className="w-16 h-16 mx-auto mb-6 text-blue-200" />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
            <p className="text-xl opacity-90">
              Your privacy is fundamental to our alumni engagement platform
            </p>
            <p className="text-sm opacity-75 mt-4">Last updated: January 2025</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-lg max-w-none">
          
          {/* Introduction */}
          <div className="bg-white rounded-3xl p-8 shadow-lg mb-8 border border-gray-100">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                <Eye className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Introduction</h2>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Alumni Nexus ("we," "our," or "us") is committed to protecting the privacy and security of your personal information. 
              This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our alumni 
              engagement platform and related services.
            </p>
            <p className="text-gray-700 leading-relaxed mt-4">
              Our platform is designed to connect educational institutions with their alumni, facilitate mentorship programs, 
              manage fundraising campaigns, and build stronger alumni networks while maintaining the highest standards of data protection.
            </p>
          </div>

          {/* Information We Collect */}
          <div className="bg-white rounded-3xl p-8 shadow-lg mb-8 border border-gray-100">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-green-500 to-green-600 text-white">
                <Database className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Information We Collect</h2>
            </div>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Personal Information</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Contact details (name, email, phone number, address)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Educational background (graduation year, degree, institution)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Professional information (current job, career history, LinkedIn profile)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Demographic information (age, location, interests)</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Platform Usage Data</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Event participation and RSVP history</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Mentorship program engagement</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Donation history and fundraising participation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Communication preferences and interaction history</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* How We Use Information */}
          <div className="bg-white rounded-3xl p-8 shadow-lg mb-8 border border-gray-100">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-purple-500 to-purple-600 text-white">
                <Users className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">How We Use Your Information</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Core Platform Services</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Facilitate alumni networking and connections</li>
                  <li>• Match mentors with students and young alumni</li>
                  <li>• Organize and manage alumni events</li>
                  <li>• Process donations and manage fundraising campaigns</li>
                  <li>• Provide career services and job opportunities</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Communication & Engagement</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Send relevant updates and notifications</li>
                  <li>• Deliver personalized content and recommendations</li>
                  <li>• Facilitate communication between alumni and institutions</li>
                  <li>• Share success stories and institutional news</li>
                  <li>• Conduct surveys and gather feedback</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Data Protection */}
          <div className="bg-white rounded-3xl p-8 shadow-lg mb-8 border border-gray-100">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-red-500 to-red-600 text-white">
                <Lock className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Data Protection & Security</h2>
            </div>
            
            <div className="space-y-4">
              <p className="text-gray-700 leading-relaxed">
                We implement industry-standard security measures to protect your personal information:
              </p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-3">
                  <div className="p-1 rounded bg-red-100">
                    <Lock className="w-4 h-4 text-red-600" />
                  </div>
                  <span><strong>Encryption:</strong> AES-256 encryption for data at rest and TLS 1.3 for data in transit</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="p-1 rounded bg-red-100">
                    <Shield className="w-4 h-4 text-red-600" />
                  </div>
                  <span><strong>Access Controls:</strong> Role-based access with multi-factor authentication</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="p-1 rounded bg-red-100">
                    <Database className="w-4 h-4 text-red-600" />
                  </div>
                  <span><strong>Regular Backups:</strong> Automated daily backups with 4-hour recovery time objective</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="p-1 rounded bg-red-100">
                    <Globe className="w-4 h-4 text-red-600" />
                  </div>
                  <span><strong>Compliance:</strong> GDPR, CCPA, and SOC 2 Type II compliance</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Your Rights */}
          <div className="bg-white rounded-3xl p-8 shadow-lg mb-8 border border-gray-100">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 text-white">
                <Users className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Your Rights & Controls</h2>
            </div>
            
            <p className="text-gray-700 leading-relaxed mb-4">
              You have the following rights regarding your personal information:
            </p>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="font-medium">Access your data</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="font-medium">Update or correct information</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="font-medium">Delete your account</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="font-medium">Control communication preferences</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="font-medium">Export your data</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="font-medium">Restrict data processing</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-3xl p-8">
            <h2 className="text-2xl font-bold mb-6">Contact Us</h2>
            <p className="mb-6 opacity-90">
              If you have any questions about this Privacy Policy or our data practices, please contact us:
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5" />
                <span>privacy@alumninexus.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5" />
                <span>+91 (800) 123-4567</span>
              </div>
            </div>
            <p className="text-sm opacity-75 mt-6">
              We will respond to all privacy-related inquiries within 72 hours.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Privacy; 