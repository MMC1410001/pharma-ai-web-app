import { AlertTriangle, FileText, TrendingUp, Zap } from "lucide-react";

const  summaryData = [
    {
      title: 'Signals',
      count: 35,
      change: '+12%',
      icon: Zap,
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
      changeColor: 'text-green-600'
    },
    {
      title: 'Actions',
      count: 23,
      change: '+8%',
      icon: TrendingUp,
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600',
      changeColor: 'text-green-600'
    },
    {
      title: 'Adverse Events',
      count: 15,
      change: '-5%',
      icon: AlertTriangle,
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-600',
      changeColor: 'text-red-600'
    },
    {
      title: 'FAQs',
      count: 24,
      change: '+15%',
      icon: FileText,
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600',
      changeColor: 'text-green-600'
    },
  ];


  const productSignalsData = [
    {
      name: 'ACMECAL-D',
      color: 'bg-green-500',
      insights: [
        'Doctors suggested alternative dosage forms such as liquid, tablet, or chewable variants?',
        'Feedback points to suboptimal and outdated tablet and strip packaging designs.',
        'Multiple doctors requested patient education leaflets on bone health and proper use?',
        'Competitors with competitors indicate a need to re-evaluate the current pricing strategy?',
        'Doctors suggested alternative dosage forms such as liquid, tablet, or chewable variants',
        'Feedback points to suboptimal and outdated tablet and strip packaging designs.'
      ]
    },
    {
      name: 'ACMEVITA',
      color: 'bg-orange-400',
      insights: [
        'Doctors suggested alternative dosage forms such as liquid, tablet, or chewable variants?',
        'Feedback points to suboptimal and outdated tablet and strip packaging designs.',
        'Multiple doctors requested patient education leaflets on bone health and proper use?',
        'Competitors with competitors indicate a need to re-evaluate the current pricing strategy?',
        'Doctors suggested alternative dosage forms such as liquid, tablet, or chewable variants',
        'Feedback points to suboptimal and outdated tablet and strip packaging designs.'
      ]
    },
    {
      name: 'ACMEBREATHE PRO',
      color: 'bg-red-500',
      insights: [
        'Doctors suggested alternative dosage forms such as liquid, tablet, or chewable variants?',
        'Feedback points to suboptimal and outdated tablet and strip packaging designs.',
        'Multiple doctors requested patient education leaflets on bone health and proper use?',
        'Competitors with competitors indicate a need to re-evaluate the current pricing strategy?',
        'Doctors suggested alternative dosage forms such as liquid, tablet, or chewable variants',
        'Feedback points to suboptimal and outdated tablet and strip packaging designs.'
      ]
    },
    {
      name: 'ACMEZYME-AP',
      color: 'bg-red-400',
      insights: [
        'Doctors suggested alternative dosage forms such as liquid, tablet, or chewable variants?',
        'Feedback points to suboptimal and outdated tablet and strip packaging designs.',
        'Multiple doctors requested patient education leaflets on bone health and proper use?',
        'Competitors with competitors indicate a need to re-evaluate the current pricing strategy?',
        'Doctors suggested alternative dosage forms such as liquid, tablet, or chewable variants',
        'Feedback points to suboptimal and outdated tablet and strip packaging designs.'
      ]
    },
    {
      name: 'ZERILIX',
      color: 'bg-green-400',
      insights: [
        'Doctors suggested alternative dosage forms such as liquid, tablet, or chewable variants?',
        'Feedback points to suboptimal and outdated tablet and strip packaging designs.',
        'Multiple doctors requested patient education leaflets on bone health and proper use?',
        'Competitors with competitors indicate a need to re-evaluate the current pricing strategy?',
        'Doctors suggested alternative dosage forms such as liquid, tablet, or chewable variants',
        'Feedback points to suboptimal and outdated tablet and strip packaging designs.'
      ]
    },
    {
      name: 'ZENOCIN',
      color: 'bg-orange-300',
      insights: [
        'Doctors suggested alternative dosage forms such as liquid, tablet, or chewable variants?',
        'Feedback points to suboptimal and outdated tablet and strip packaging designs.',
        'Multiple doctors requested patient education leaflets on bone health and proper use?',
        'Competitors with competitors indicate a need to re-evaluate the current pricing strategy?',
        'Doctors suggested alternative dosage forms such as liquid, tablet, or chewable variants',
        'Feedback points to suboptimal and outdated tablet and strip packaging designs.'
      ]
    }
  ];

  const faqsData = [
    {
      name: 'ACMECAL-D',
      color: 'bg-red-500',
      categories: [
        {
          title: 'Formulation Innovation',
          description: 'Doctors suggested alternative dosage forms such as liquid, tablet, or chewable variants?'
        },
        {
          title: 'Packaging Redesign',
          description: 'Feedback points to suboptimal and outdated tablet and strip packaging designs.'
        },
        {
          title: 'Educational Support',
          description: 'Multiple doctors requested patient education leaflets on bone health and proper use.'
        },
        {
          title: 'Pricing Competitiveness',
          description: 'Competitors with competitors indicate a need to re-evaluate the current pricing strategy?'
        }
      ]
    },
    {
      name: 'ACMEVITA',
      color: 'bg-orange-400',
      categories: [
        {
          title: 'Formulation Innovation',
          description: 'Doctors suggested alternative dosage forms such as liquid, tablet, or chewable variants?'
        },
        {
          title: 'Packaging Redesign',
          description: 'Feedback points to suboptimal and outdated tablet and strip packaging designs.'
        },
        {
          title: 'Educational Support',
          description: 'Multiple doctors requested patient education leaflets on bone health and proper use.'
        },
        {
          title: 'Pricing Competitiveness',
          description: 'Competitors with competitors indicate a need to re-evaluate the current pricing strategy?'
        }
      ]
    },
    {
      name: 'ACMEBREATHE PRO',
      color: 'bg-green-500',
      categories: [
        {
          title: 'Formulation Innovation',
          description: 'Doctors suggested alternative dosage forms such as liquid, tablet, or chewable variants?'
        },
        {
          title: 'Packaging Redesign',
          description: 'Feedback points to suboptimal and outdated tablet and strip packaging designs.'
        },
        {
          title: 'Educational Support',
          description: 'Multiple doctors requested patient education leaflets on bone health and proper use.'
        },
        {
          title: 'Pricing Competitiveness',
          description: 'Competitors with competitors indicate a need to re-evaluate the current pricing strategy?'
        }
      ]
    }
  ];

  const secondRowFaqs = [
    {
      name: 'ACMECAL-D',
      color: 'bg-red-500',
      categories: [
        {
          title: 'Formulation Innovation',
          description: 'Doctors suggested alternative dosage forms such as liquid, tablet, or chewable variants?'
        },
        {
          title: 'Packaging Redesign',
          description: 'Feedback points to suboptimal and outdated tablet and strip packaging designs.'
        },
        {
          title: 'Educational Support',
          description: 'Multiple doctors requested patient education leaflets on bone health and proper use.'
        },
        {
          title: 'Pricing Competitiveness',
          description: 'Competitors with competitors indicate a need to re-evaluate the current pricing strategy?'
        }
      ]
    },
    {
      name: 'ACMEBREATHE PRO',
      color: 'bg-green-500',
      categories: [
        {
          title: 'Formulation Innovation',
          description: 'Doctors suggested alternative dosage forms such as liquid, tablet, or chewable variants?'
        },
        {
          title: 'Packaging Redesign',
          description: 'Feedback points to suboptimal and outdated tablet and strip packaging designs.'
        },
        {
          title: 'Educational Support',
          description: 'Multiple doctors requested patient education leaflets on bone health and proper use.'
        },
        {
          title: 'Pricing Competitiveness',
          description: 'Competitors with competitors indicate a need to re-evaluate the current pricing strategy?'
        }
      ]
    },
    {
      name: 'ACMEVITA',
      color: 'bg-orange-400',
      categories: [
        {
          title: 'Formulation Innovation',
          description: 'Doctors suggested alternative dosage forms such as liquid, tablet, or chewable variants?'
        },
        {
          title: 'Packaging Redesign',
          description: 'Feedback points to suboptimal and outdated tablet and strip packaging designs.'
        },
        {
          title: 'Educational Support',
          description: 'Multiple doctors requested patient education leaflets on bone health and proper use.'
        },
        {
          title: 'Pricing Competitiveness',
          description: 'Competitors with competitors indicate a need to re-evaluate the current pricing strategy?'
        }
      ]
    }
  ];

  const trendingSignals = [
    {
      title: "Competitor's new Antibiotic is capturing a lot of market share in Mumbai | Pune | Delhi affecting in our flagship product sales",
      date: '10th June 2025',
      location: 'Mumbai',
      type: 'RSM',
      category: 'Marketing Mention',
      priority: 10
    },
    {
      title: "Competitors Intensified on-ground marketing by Sponsoring multiple CMEs in Mumbai, which lead in increase in prescriptions",
      date: '10th June 2025',
      location: 'Mumbai',
      type: 'RSM',
      category: 'Marketing Mention',
      priority: 10
    },
    {
      title: "New pricing strategy implemented by competitor affecting our market position in Delhi region",
      date: '9th June 2025',
      location: 'Delhi',
      type: 'ASM',
      category: 'Pricing Alert',
      priority: 8
    },
    {
      title: "Doctor feedback indicates preference for liquid formulation over tablet form",
      date: '8th June 2025',
      location: 'Pune',
      type: 'MR',
      category: 'Product Feedback',
      priority: 7
    },
    {
      title: "Increased demand for patient education materials in cardiology segment",
      date: '7th June 2025',
      location: 'Bangalore',
      type: 'RSM',
      category: 'Educational Need',
      priority: 6
    }
  ];


  export {summaryData,productSignalsData,faqsData,secondRowFaqs,trendingSignals}