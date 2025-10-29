const mongoose = require('mongoose');

const componentSchema = new mongoose.Schema(
  {
    header: {
      title: {
        type: String,
        default: 'Welcome to Dashboard',
      },
      imageUrl: {
        type: String,
        default: '',
      },
    },
    navbar: {
      links: [
        {
          label: {
            type: String,
            required: true,
          },
          url: {
            type: String,
            required: true,
          },
        },
      ],
    },
    footer: {
      email: {
        type: String,
        default: 'contact@example.com',
      },
      phone: {
        type: String,
        default: '+94 (71) 123-4567',
      },
      address: {
        type: String,
        default: '123 Main St, City, State 12345',
      },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Component', componentSchema);
