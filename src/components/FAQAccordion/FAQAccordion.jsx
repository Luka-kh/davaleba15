import { useState } from "react"
import styles from "./FAQAccordion.module.css"

const questions = [
  {
    question: "How many team members can I invite?",
    answer:
      "You can invite up to 2 additional users on the Free plan. There is no limit on team members for the Premium plan.",
  },
  {
    question: "What is the maximum file upload size?",
    answer:
      "No more than 2GB. All files in your account must fit your allotted storage space.",
  },
  {
    question: "How do I reset my password?",
    answer:
      "Click “Forgot password” from the login page or “Change password” from your profile page.",
  },
  {
    question: "Can I cancel my subscription?",
    answer:
      "Yes! Send us a message and we will process your request no questions asked.",
  },
  {
    question: "Do you provide additional support?",
    answer:
      "Chat and email support is available 24/7. Phone lines are open during normal business hours.",
  },
];

function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState(1);

  function handleClick(index) {
    if (openIndex === index) {
      setOpenIndex(null)
    } else {
      setOpenIndex(index)
    }
  }

  return (
    <section className={styles.card}>
      <div className={styles.imageBox}>
        <img
          className={styles.patternImage}
          src="/images/bg-pattern-desktop.svg"
          alt=""
        />

        <img
          className={styles.mainImage}
          src="/images/illustration-woman-online-desktop.svg"
          alt="Woman online illustration"
        />
      </div>

      <img
        className={styles.boxImage}
        src="/images/illustration-box-desktop.svg"
        alt=""
      />

      <div className={styles.content}>
        <h1 className={styles.title}>FAQ</h1>

        <div className={styles.list}>
          {questions.map((item, index) => (
            <div className={styles.item} key={index}>
              <button
                className={styles.question}
                onClick={() => handleClick(index)}
              >
                <span className={openIndex === index ? styles.bold : ""}>
                  {item.question}
                </span>

                <span
                  className={
                    openIndex === index
                      ? `${styles.arrow} ${styles.rotate}`
                      : styles.arrow
                  }
                >
                  ▼
                </span>
              </button>

              {openIndex === index && (
                <p className={styles.answer}>{item.answer}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQAccordion;