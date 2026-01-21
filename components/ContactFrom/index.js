import React, { Component } from "react";
import emailjs from "emailjs-com";

class ContactForm extends Component {
  state = {
    name: "",
    lastname: "",
    email: "",
    subject: "",
    message: "",
    error: {},
  };

  changeHandler = (e) => {
    this.setState({
      [e.target.name]: e.target.value,
    });
  };

  submitHandler = (e) => {
    e.preventDefault();

    const { name, lastname, email, subject, message } = this.state;
    let error = {};

    if (!name) error.name = "Please enter your name";
    if (!lastname) error.lastname = "Please enter your lastname";
    if (!email) error.email = "Please enter your email";
    if (!subject) error.subject = "Please enter subject";
    if (!message) error.message = "Please enter message";

    if (Object.keys(error).length > 0) {
      this.setState({ error });
      return;
    }

    emailjs
      .send(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        {
          name,
          lastname,
          email,
          subject,
          message,
        },
        "YOUR_PUBLIC_KEY"
      )
      .then(
        () => {
          alert("Message sent successfully!");
          this.setState({
            name: "",
            lastname: "",
            email: "",
            subject: "",
            message: "",
            error: {},
          });
        },
        (error) => {
          alert("Failed to send message");
          console.log(error);
        }
      );
  };

  render() {
    const { name, lastname, email, subject, message, error } = this.state;

    return (
      <form onSubmit={this.submitHandler}>
        <input name="name" value={name} onChange={this.changeHandler} placeholder="Name" />
        <p>{error.name}</p>

        <input name="lastname" value={lastname} onChange={this.changeHandler} placeholder="Lastname" />
        <p>{error.lastname}</p>

        <input name="email" value={email} onChange={this.changeHandler} placeholder="Email" />
        <p>{error.email}</p>

        <input name="subject" value={subject} onChange={this.changeHandler} placeholder="Subject" />
        <p>{error.subject}</p>

        <textarea name="message" value={message} onChange={this.changeHandler} placeholder="Message" />
        <p>{error.message}</p>

        <button type="submit" className="template-btn" >Send Message</button>
      </form>
    );
  }
}

export default ContactForm;
