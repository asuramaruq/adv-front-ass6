'use client';

import { useState, type ChangeEvent } from 'react';
import Stepper from './index';

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  plan: string;
  features: string[];
}

/**
 * StepperDemo - Demonstrates all features of the Stepper component library.
 */
export default function StepperDemo() {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    country: '',
    plan: 'basic',
    features: [],
  });
  const [isComplete, setIsComplete] = useState(false);

  const handleInputChange = (field: keyof FormData) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  const handleCheckboxChange = (feature: string) => (e: ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      features: e.target.checked
        ? [...prev.features, feature]
        : prev.features.filter((f) => f !== feature),
    }));
  };

  const handleComplete = () => {
    console.log('Form completed!', { formData });
    setIsComplete(true);
  };

  const validateStep = async (stepIndex: number): Promise<boolean> => {
    if (stepIndex === 0) {
      if (!formData.firstName || !formData.email) {
        alert('Please fill in required fields');
        return false;
      }
    }
    return true;
  };

  if (isComplete) {
    return (
      <div className="stepper-demo">
        <div className="step-success">
          <div className="step-success-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h2 className="step-success-title">Registration Complete!</h2>
          <p className="step-success-message">
            Thank you, {formData.firstName}! Your account has been created.
          </p>
          <button
            onClick={() => {
              setIsComplete(false);
              setFormData({
                firstName: '',
                lastName: '',
                email: '',
                phone: '',
                address: '',
                city: '',
                country: '',
                plan: 'basic',
                features: [],
              });
            }}
            className="stepper-nav-btn stepper-nav-btn--next"
            style={{ marginTop: '24px' }}
          >
            Start Over
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="stepper-demo">
      <h1 style={{ textAlign: 'center', marginBottom: '32px', color: '#334155' }}>
        Multi-Step Registration Form
      </h1>

      <Stepper
        initialStep={0}
        onStepChange={(step) => console.log('Step changed:', step)}
        onComplete={handleComplete}
      >
        <Stepper.Progress showLabels showNumbers />

        <Stepper.Steps>
          {/* Step 1: Personal Information */}
          <Stepper.Step
            title="Personal Info"
            description="Your basic information"
          >
            {() => (
              <div className="step-form">
                <h3 style={{ margin: 0, color: '#334155' }}>Personal Information</h3>
                <p style={{ color: '#64748b', marginTop: '4px' }}>
                  Please provide your personal details.
                </p>

                <div className="step-form-row">
                  <div className="step-form-group">
                    <label className="step-form-label step-form-label--required">
                      First Name
                    </label>
                    <input
                      type="text"
                      className="step-form-input"
                      placeholder="John"
                      value={formData.firstName}
                      onChange={handleInputChange('firstName')}
                      aria-required="true"
                    />
                  </div>

                  <div className="step-form-group">
                    <label className="step-form-label">Last Name</label>
                    <input
                      type="text"
                      className="step-form-input"
                      placeholder="Doe"
                      value={formData.lastName}
                      onChange={handleInputChange('lastName')}
                    />
                  </div>
                </div>

                <div className="step-form-group">
                  <label className="step-form-label step-form-label--required">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="step-form-input"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleInputChange('email')}
                    aria-required="true"
                  />
                </div>

                <div className="step-form-group">
                  <label className="step-form-label">Phone Number</label>
                  <input
                    type="tel"
                    className="step-form-input"
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={handleInputChange('phone')}
                  />
                </div>
              </div>
            )}
          </Stepper.Step>

          {/* Step 2: Address */}
          <Stepper.Step
            title="Address"
            description="Your location"
          >
            <div className="step-form">
              <h3 style={{ margin: 0, color: '#334155' }}>Address Details</h3>
              <p style={{ color: '#64748b', marginTop: '4px' }}>
                Where should we send your welcome package?
              </p>

              <div className="step-form-group">
                <label className="step-form-label">Street Address</label>
                <input
                  type="text"
                  className="step-form-input"
                  placeholder="123 Main Street"
                  value={formData.address}
                  onChange={handleInputChange('address')}
                />
              </div>

              <div className="step-form-row">
                <div className="step-form-group">
                  <label className="step-form-label">City</label>
                  <input
                    type="text"
                    className="step-form-input"
                    placeholder="New York"
                    value={formData.city}
                    onChange={handleInputChange('city')}
                  />
                </div>

                <div className="step-form-group">
                  <label className="step-form-label">Country</label>
                  <select
                    className="step-form-select"
                    value={formData.country}
                    onChange={handleInputChange('country')}
                  >
                    <option value="">Select country</option>
                    <option value="us">United States</option>
                    <option value="uk">United Kingdom</option>
                    <option value="ca">Canada</option>
                    <option value="au">Australia</option>
                    <option value="de">Germany</option>
                    <option value="fr">France</option>
                  </select>
                </div>
              </div>
            </div>
          </Stepper.Step>

          {/* Step 3: Plan Selection */}
          <Stepper.Step
            title="Plan"
            description="Choose your plan"
          >
            <div className="step-form">
              <h3 style={{ margin: 0, color: '#334155' }}>Select Your Plan</h3>
              <p style={{ color: '#64748b', marginTop: '4px' }}>
                Choose the plan that works best for you.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px' }}>
                {[
                  { id: 'basic', name: 'Basic', price: '$9/mo', desc: 'Perfect for getting started' },
                  { id: 'pro', name: 'Pro', price: '$29/mo', desc: 'For growing businesses' },
                  { id: 'enterprise', name: 'Enterprise', price: '$99/mo', desc: 'For large organizations' },
                ].map((plan) => (
                  <label
                    key={plan.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      padding: '16px',
                      backgroundColor: formData.plan === plan.id ? '#f0f4ff' : 'white',
                      border: `2px solid ${formData.plan === plan.id ? '#667eea' : '#e2e8f0'}`,
                      borderRadius: '8px',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                    }}
                  >
                    <input
                      type="radio"
                      name="plan"
                      value={plan.id}
                      checked={formData.plan === plan.id}
                      onChange={handleInputChange('plan')}
                      style={{ marginRight: '16px' }}
                    />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, color: '#334155' }}>{plan.name}</div>
                      <div style={{ fontSize: '14px', color: '#64748b' }}>{plan.desc}</div>
                    </div>
                    <div style={{ fontWeight: 700, color: '#667eea' }}>{plan.price}</div>
                  </label>
                ))}
              </div>

              <div style={{ marginTop: '24px' }}>
                <span className="step-form-label">Additional Features</span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
                  {['Priority Support', 'Custom Domain', 'Advanced Analytics', 'API Access'].map((feature) => (
                    <label key={feature} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <input
                        type="checkbox"
                        checked={formData.features.includes(feature)}
                        onChange={handleCheckboxChange(feature)}
                      />
                      <span style={{ color: '#475569' }}>{feature}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </Stepper.Step>

          {/* Step 4: Review */}
          <Stepper.Step
            title="Review"
            description="Confirm your details"
          >
            {() => (
              <div className="step-form">
                <h3 style={{ margin: 0, color: '#334155' }}>Review Your Information</h3>
                <p style={{ color: '#64748b', marginTop: '4px' }}>
                  Please review your details before submitting.
                </p>

                <div className="step-summary">
                  <div className="step-summary-section">
                    <h4 className="step-summary-title">Personal Information</h4>
                    <div className="step-summary-item">
                      <span className="step-summary-label">Name</span>
                      <span className="step-summary-value">
                        {formData.firstName} {formData.lastName || '-'}
                      </span>
                    </div>
                    <div className="step-summary-item">
                      <span className="step-summary-label">Email</span>
                      <span className="step-summary-value">{formData.email || '-'}</span>
                    </div>
                    <div className="step-summary-item">
                      <span className="step-summary-label">Phone</span>
                      <span className="step-summary-value">{formData.phone || '-'}</span>
                    </div>
                  </div>

                  <div className="step-summary-section">
                    <h4 className="step-summary-title">Address</h4>
                    <div className="step-summary-item">
                      <span className="step-summary-label">Street</span>
                      <span className="step-summary-value">{formData.address || '-'}</span>
                    </div>
                    <div className="step-summary-item">
                      <span className="step-summary-label">City</span>
                      <span className="step-summary-value">{formData.city || '-'}</span>
                    </div>
                    <div className="step-summary-item">
                      <span className="step-summary-label">Country</span>
                      <span className="step-summary-value">{formData.country || '-'}</span>
                    </div>
                  </div>

                  <div className="step-summary-section">
                    <h4 className="step-summary-title">Plan</h4>
                    <div className="step-summary-item">
                      <span className="step-summary-label">Selected Plan</span>
                      <span className="step-summary-value" style={{ textTransform: 'capitalize' }}>
                        {formData.plan}
                      </span>
                    </div>
                    <div className="step-summary-item">
                      <span className="step-summary-label">Features</span>
                      <span className="step-summary-value">
                        {formData.features.length > 0 ? formData.features.join(', ') : 'None'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </Stepper.Step>
        </Stepper.Steps>

        <Stepper.Navigation
          prevLabel="Back"
          nextLabel="Continue"
          completeLabel="Submit Registration"
          onBeforeNext={validateStep}
        />
      </Stepper>
    </div>
  );
}
