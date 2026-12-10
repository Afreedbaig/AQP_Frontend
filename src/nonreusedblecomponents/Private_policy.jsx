import Navbar from "./navbar";
import "./Private_policy.css";
function Private_policy() {
    return (
        <div>
            <Navbar />
            <div className="privacy-section">
                <h2 className="privacy-heading">1. Information We Collect</h2>
                <div className="privacy-body">
                    <h3 className="privacy-subheading">
                        Google Account Information (Sign-In)
                    </h3>
                    <p>
                        When you sign in with Google, we only collect and store
                        the following basic account details in our database:
                    </p>
                    <ul>
                        <li>
                            <strong>Email address</strong> (your Gmail address)
                        </li>
                        <li>
                            <strong>Name</strong>
                        </li>
                        <li>
                            <strong>Profile picture</strong>
                        </li>
                    </ul>
                    <p>
                        We do not request or access other Google services,
                        emails, Drive files, contacts, or unrelated Google
                        account data through Google sign-in.
                    </p>

                    <h3 className="privacy-subheading">
                        Uploaded Question Papers (PDFs)
                    </h3>
                    <p>When users manually upload PDF files to QuestionEra:</p>
                    <ul>
                        <li>
                            Uploaded files are reviewed before publication so
                            that only academic question papers are approved and
                            shared on the platform. Non-question-paper PDFs are
                            rejected and not kept in the public archive.
                        </li>
                        <li>
                            <strong>
                                Do not include personal, private, or sensitive
                                information
                            </strong>{" "}
                            inside uploaded PDFs (such as your full name, roll
                            number, phone number, address, or IDs). Approved
                            question papers are intended to be shared publicly
                            with other users.
                        </li>
                    </ul>
                </div>
            </div>

            <div className="privacy-section">
                <h2 className="privacy-heading">2. How We Use Information</h2>
                <div className="privacy-body">
                    <p>We use the information we collect to:</p>
                    <ul>
                        <li>
                            Authenticate your account and display your basic
                            profile details where needed on the platform.
                        </li>
                        <li>
                            Review, approve, organize, and serve approved
                            question paper PDFs to users.
                        </li>
                        <li>
                            Maintain security, prevent abuse, and keep the
                            service running reliably.
                        </li>
                    </ul>
                </div>
            </div>

            <div className="privacy-section">
                <h2 className="privacy-heading">
                    3. Sharing and Public Visibility
                </h2>
                <div className="privacy-body">
                    <ul>
                        <li>
                            <strong>Approved PDFs:</strong> Question paper PDFs
                            that pass review are made available for viewing and
                            downloading by users of QuestionEra.
                        </li>
                        <li>
                            <strong>Account Data:</strong> We do not sell your
                            Gmail address, name, or profile picture to third
                            parties or data brokers. Information is only shared
                            or disclosed if required by law or to protect the
                            security and integrity of the platform.
                        </li>
                    </ul>
                </div>
            </div>

            <div className="privacy-section">
                <h2 className="privacy-heading">4. Cookies and Storage</h2>
                <div className="privacy-body">
                    <p>
                        We may use browser cookies, session storage, or local
                        storage strictly as needed to keep you signed in and
                        support core website functionality.
                    </p>
                </div>
            </div>

            <div className="privacy-section">
                <h2 className="privacy-heading">
                    5. Data Retention and Deletion
                </h2>
                <div className="privacy-body">
                    <p>
                        We retain your account record (email, name, and profile
                        picture) for as long as your account remains active or
                        as needed to operate the service. Approved question
                        papers may remain available as part of the study
                        archive. To request account or data removal, contact us
                        using the details below.
                    </p>
                </div>
            </div>

            <div className="privacy-section">
                <h2 className="privacy-heading">6. Changes to This Policy</h2>
                <div className="privacy-body">
                    <p>
                        We may update this Privacy Policy from time to time as
                        QuestionEra evolves. Any changes will be posted on this
                        page with an updated "Last updated" date.
                    </p>
                </div>
            </div>

            <div className="privacy-section">
                <h2 className="privacy-heading">7. Contact</h2>
                <div className="privacy-body">
                    <p>
                        If you have questions about this Privacy Policy or want
                        to request data deletion, contact us at:
                    </p>
                    <ul>
                        <li>
                            <strong>Website:</strong>{" "}
                            https://aqp-frontend-kdnw.onrender.com/
                        </li>
                        <li>
                            <strong>Email:</strong> mafreedbaig@gmail.com
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default Private_policy;
