# ClarityAI - Healthcare Management System

A modern, evidence-based healthcare management platform designed for both healthcare practitioners and individuals, featuring differentiated user interfaces and comprehensive clinical data management.

## 🏥 Features

### User Type Differentiation
- **Practitioner Interface**: Dashboard for healthcare providers with patient management, meetings, notes, and action items
- **Individual Interface**: Evidence-based clinical dashboard with real medical measures, laboratory values, imaging studies, clinical encounters, treatment plans, and longitudinal trends

### Evidence-Based Clinical Measures
- **Vital Signs**: Blood pressure, heart rate, temperature, respiratory rate, oxygen saturation, BMI
- **Comprehensive Metabolic Panel**: Glucose, electrolytes, kidney function, liver function
- **Complete Blood Count**: Red blood cells, white blood cells, platelets
- **Lipid Panel**: Total cholesterol, LDL, HDL, triglycerides
- **Additional Markers**: Hemoglobin A1C, fasting glucose, TSH

### Clinical Documentation
- **Medical Imaging**: X-rays, MRIs, CT scans, cardiac studies
- **Clinical Encounters**: Professional SOAP notes format
- **Treatment Plans**: Evidence-based protocols (ACC/AHA guidelines)
- **Clinical Trends**: Longitudinal tracking of medical parameters

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (optional, for development)

### Installation
1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd ClarityAI
   ```

2. Open `index.html` in your web browser:
   ```bash
   # Using a local server (recommended)
   python -m http.server 8000
   # or
   npx serve .
   ```

3. Navigate to `http://localhost:8000` (or appropriate port)

### Usage
1. **Sign Up**: Create an account as either a practitioner or individual
2. **Login**: Access your personalized dashboard
3. **Navigate**: Use the tabbed interface to access different features

## 🎨 Design Principles

### Evidence-Based Approach
- All clinical measures based on established medical standards
- Reference ranges from peer-reviewed medical literature
- Compliance with ACC/AHA, CDC, WHO guidelines
- Professional medical terminology and documentation

### User Experience
- Clean, modern interface with healthcare-focused design
- Responsive layout for desktop and mobile devices
- Intuitive navigation with clear visual hierarchy
- Accessibility-focused design patterns

### Technical Standards
- Semantic HTML5 structure
- Modern CSS with custom properties
- Vanilla JavaScript for maximum compatibility
- Component-based architecture for maintainability

## 📁 Project Structure

```
ClarityAI/
├── index.html          # Main application interface
├── styles.css          # Complete styling system
├── script.js           # Application logic and interactions
└── README.md           # This documentation
```

## 🔧 Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Design**: Custom CSS with CSS Grid and Flexbox
- **Icons**: Font Awesome 6.4.0
- **Fonts**: Google Fonts (Inter)
- **Storage**: LocalStorage for session management

## 🏛️ Medical Standards Compliance

### Guidelines and References
- **ACC/AHA 2017 Hypertension Guidelines**
- **ACC/AHA 2019 Primary Prevention Guidelines**
- **CDC Adult Immunization Schedule**
- **NCBI Vital Sign Assessment Standards**
- **MedlinePlus Laboratory Test Standards**

### Clinical Measures
All laboratory values and reference ranges are based on:
- Evidence-based medical literature
- Peer-reviewed clinical guidelines
- Standard medical reference ranges
- Professional medical documentation standards

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Medical guidelines from ACC/AHA, CDC, WHO
- Clinical standards from NCBI and MedlinePlus
- Design inspiration from modern healthcare applications
- Evidence-based medicine principles

## 📞 Contact

For questions, suggestions, or support, please open an issue in the repository.

---

**Note**: This application is designed for demonstration and educational purposes. Always consult with qualified healthcare professionals for medical advice and treatment decisions.
