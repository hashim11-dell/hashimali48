export default function HomePage() {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-4">Welcome to Our Medical Clinic</h2>
      <p className="mb-6 text-gray-700">
        Providing trusted healthcare services for your family with expert doctors and modern facilities.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-4 border rounded-lg shadow">
          <h3 className="font-semibold text-xl mb-2">General Checkups</h3>
          <p>Regular health checkups to ensure your wellbeing.</p>
        </div>
        <div className="p-4 border rounded-lg shadow">
          <h3 className="font-semibold text-xl mb-2">Pediatrics</h3>
          <p>Specialized care for children and newborns.</p>
        </div>
        <div className="p-4 border rounded-lg shadow">
          <h3 className="font-semibold text-xl mb-2">Emergency Care</h3>
          <p>24/7 emergency services with dedicated staff.</p>
        </div>
      </div>
    </div>
  );
}
