
const businessRegisterForm = document.getElementById('business-register-form');
if (businessRegisterForm) {
  businessRegisterForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const user = auth.currentUser;
    if (!user) {
      alert('You need to log in first.');
      return;
    }

    const uid = user.uid; // Firebase User UID

    const businessData = {
      uid,
      businessName: document.getElementById('business-name').value,
      ownerName: document.getElementById('owner-name').value,
      contactNumber: document.getElementById('business-contact').value,
      email: document.getElementById('business-email').value,
      category: document.getElementById('business-category').value,
      description: document.getElementById('business-description').value,
      goals: document.getElementById('business-goals').value,
      features: Array.from(
        document.querySelectorAll('.form-group-checkbox-group input[type="checkbox"]:checked')
      ).map((checkbox) => checkbox.value),
      registeredAt: firebase.firestore.FieldValue.serverTimestamp(),
    };

    db.collection('businesses')
      .doc(uid)
      .set(businessData)
      .then(() => {
        alert('Business registered successfully!');
        businessRegisterForm.reset();
      })
      .catch((error) => {
        console.error('Error storing business data:', error);
        alert('An error occurred. Please try again.');
      });
  });
}
