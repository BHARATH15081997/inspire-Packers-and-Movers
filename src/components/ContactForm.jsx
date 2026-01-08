function ContactForm() {
  return (
    <section style={styles.section}>
      <h2>Get a Free Moving Quote</h2>

      <form style={styles.form}>
        <input type="text" placeholder="Full Name" />
        <input type="tel" placeholder="Phone Number" />
        <input type="text" placeholder="From City" />
        <input type="text" placeholder="To City" />

        <button type="submit">Submit Request</button>
      </form>
    </section>
  );
}

const styles = {
  section: {
    padding: "80px 20px",
    backgroundColor: "#e0e7ff",
    textAlign: "center",
  },
  form: {
    maxWidth: "420px",
    margin: "40px auto",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
};

export default ContactForm;
