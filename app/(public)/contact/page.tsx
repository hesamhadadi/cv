import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function ContactPage() {
    return (
        <div className="max-w-lg mx-auto space-y-8">
            <h1 className="text-3xl font-bold text-center">Contact Me</h1>

            <form className="space-y-4">
                <Input placeholder="Your Name" />
                <Input type="email" placeholder="Your Email" />
                <textarea
                    className="w-full p-3 bg-gray-900 border border-gray-700 rounded text-white outline-none focus:border-blue-500"
                    rows={5}
                    placeholder="Your Message"
                ></textarea>

                <Button className="w-full">Send Message</Button>
            </form>
        </div>
    );
}
