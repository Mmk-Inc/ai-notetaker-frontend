import {
  Card, CardContent, CardHeader, CardTitle,
} from '~components/ui/card';

const Legal = () => {
  return (
    <div className="container max-w-4xl mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Legal Information</CardTitle>
        </CardHeader>
        <CardContent className="prose dark:prose-invert max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">HIPAA Compliance</h2>
            <p>
              Our platform is designed to meet HIPAA requirements for protecting
              sensitive patient health information. We implement various security
              measures including:
            </p>
            <ul className="list-disc pl-6 mt-2">
              <li>Encrypted data storage and transmission</li>
              <li>Secure user authentication</li>
              <li>Regular security audits</li>
              <li>Access controls and monitoring</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Terms of Service</h2>
            <p>
              By using our platform, you agree to maintain patient confidentiality
              and follow all applicable healthcare privacy laws and regulations.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Privacy Policy</h2>
            <p>
              We are committed to protecting your privacy and the confidentiality
              of your patients' information. Our privacy policy outlines how we
              collect, use, and protect data on our platform.
            </p>
          </section>
        </CardContent>
      </Card>
    </div>
  );
};

export default Legal;
