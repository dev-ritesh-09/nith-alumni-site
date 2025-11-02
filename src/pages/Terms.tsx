import { useEffect } from 'react';
import { FileText, Users, Shield, CreditCard, AlertTriangle, CheckCircle, Mail, Phone } from 'lucide-react';

const Terms = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <FileText className="w-16 h-16 mx-auto mb-6 text-blue-200" />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Terms of Service</h1>
            <p className="text-xl opacity-90">
              Terms governing your use of the Alumni Nexus platform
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
                <FileText className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Agreement to Terms</h2>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Welcome to Alumni Nexus! These Terms of Service ("Terms") govern your use of our alumni engagement platform 
              and related services. By accessing or using Alumni Nexus, you agree to be bound by these Terms and our Privacy Policy.
            </p>
            <p className="text-gray-700 leading-relaxed mt-4">
              Alumni Nexus is a comprehensive platform designed to connect educational institutions with their alumni, 
              facilitate mentorship programs, manage fundraising campaigns, and strengthen alumni networks through innovative technology.
            </p>
          </div>

          {/* Platform Services */}
          <div className="bg-white rounded-3xl p-8 shadow-lg mb-8 border border-gray-100">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-green-500 to-green-600 text-white">
                <Users className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Platform Services</h2>
            </div>
            
            <p className="text-gray-700 leading-relaxed mb-4">
              Alumni Nexus provides the following services to educational institutions and their alumni:
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">For Institutions</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Alumni database management and analytics</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Fundraising campaign management</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Event planning and management tools</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Communication and engagement platforms</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">For Alumni & Students</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Professional networking opportunities</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Mentorship program participation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Career services and job opportunities</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Alumni events and community engagement</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* User Responsibilities */}
          <div className="bg-white rounded-3xl p-8 shadow-lg mb-8 border border-gray-100">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-purple-500 to-purple-600 text-white">
                <Shield className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">User Responsibilities</h2>
            </div>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Account Security</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Maintain the confidentiality of your login credentials</li>
                  <li>• Notify us immediately of any unauthorized access</li>
                  <li>• Use strong passwords and enable two-factor authentication</li>
                  <li>• Keep your profile information accurate and up-to-date</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Acceptable Use</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Respect other users' privacy and intellectual property</li>
                  <li>• Use the platform for legitimate educational and professional purposes</li>
                  <li>• Comply with all applicable laws and regulations</li>
                  <li>• Report any suspicious or inappropriate behavior</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Payment Terms */}
          <div className="bg-white rounded-3xl p-8 shadow-lg mb-8 border border-gray-100">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 text-white">
                <CreditCard className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Payment Terms</h2>
            </div>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Subscription Plans</h3>
                <p className="text-gray-700">
                  Alumni Nexus offers various subscription plans for educational institutions. All fees are quoted in Indian Rupees (₹) 
                  and are billed monthly or annually as selected during subscription.
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Payment Processing</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Payments are processed securely through our certified payment partners</li>
                  <li>• All transactions are encrypted and comply with PCI DSS standards</li>
                  <li>• Automatic renewal unless cancelled 30 days before renewal date</li>
                  <li>• Refunds available within 30 days of initial subscription</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Donation Processing</h3>
                <p className="text-gray-700">
                  For donations made through our platform, we act as a payment processor. All donations are subject to 
                  the terms and conditions of the receiving institution. Tax receipts are generated automatically 
                  in compliance with Indian tax regulations.
                </p>
              </div>
            </div>
          </div>

          {/* Intellectual Property */}
          <div className="bg-white rounded-3xl p-8 shadow-lg mb-8 border border-gray-100">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-teal-500 to-teal-600 text-white">
                <Shield className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Intellectual Property</h2>
            </div>
            
            <div className="space-y-4">
              <p className="text-gray-700 leading-relaxed">
                The Alumni Nexus platform, including its design, functionality, and content, is protected by intellectual property laws. 
                You are granted a limited, non-exclusive license to use the platform in accordance with these Terms.
              </p>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Your Content</h3>
                <p className="text-gray-700">
                  You retain ownership of any content you submit to the platform. By sharing content, you grant us a license 
                  to use, display, and distribute it within the platform for the purpose of providing our services.
                </p>
              </div>
            </div>
          </div>

          {/* Limitation of Liability */}
          <div className="bg-white rounded-3xl p-8 shadow-lg mb-8 border border-gray-100">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-red-500 to-red-600 text-white">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Limitation of Liability</h2>
            </div>
            
            <div className="space-y-4">
              <p className="text-gray-700 leading-relaxed">
                Alumni Nexus provides the platform "as is" and makes no warranties about the completeness, reliability, 
                or accuracy of the information or services provided.
              </p>
              
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-yellow-800 mb-2">Important Notice</h4>
                    <p className="text-yellow-700 text-sm">
                      Our liability is limited to the amount paid by you for the services in the 12 months 
                      preceding any claim. We are not liable for indirect, incidental, or consequential damages.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Termination */}
          <div className="bg-white rounded-3xl p-8 shadow-lg mb-8 border border-gray-100">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-gray-500 to-gray-600 text-white">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Termination</h2>
            </div>
            
            <p className="text-gray-700 leading-relaxed">
              Either party may terminate this agreement at any time. Upon termination, your access to the platform will cease, 
              but these Terms will continue to apply to any disputes or claims arising before termination. 
              We will provide reasonable notice and assistance with data export upon termination.
            </p>
          </div>

          {/* Contact */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-3xl p-8">
            <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
            <p className="mb-6 opacity-90">
              If you have any questions about these Terms of Service, please contact us:
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5" />
                <span>legal@alumninexus.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5" />
                <span>+91 (800) 123-4567</span>
              </div>
            </div>
            <p className="text-sm opacity-75 mt-6">
              We will respond to all legal inquiries within 5 business days.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Terms; 