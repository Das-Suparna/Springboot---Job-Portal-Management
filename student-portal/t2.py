import tkinter as tk
from tkinter import *
from tkinter import messagebox
from pymongo import MongoClient
from datetime import datetime, timedelta
from dateutil import parser  # Importing dateutil parser to handle date string parsing
from datetime import datetime, timedelta, time
from bson import ObjectId 
import ctypes
import win32api
import win32con
#from questiontextclassify import *
from l1 import *
# MongoDB connection details
MONGO_URI = "mongodb://localhost:27017/"
DB_NAME = "gradedb"
QUESTION_COLLECTION_NAME = "questionpapers"
STUDENT_COLLECTION_NAME = "studentinfos"
SCHEDULE_COLLECTION_NAME = "examschedules"

class ExamApp:
    def __init__(self, root):
        self.root = root
        self.setup_fullscreen()
        self.root.configure(bg="white")

        self.img = tk.PhotoImage(file='D:\\TY sem 5\\gradevalpro\\logo.png')
        self.root.iconphoto(False, self.img)

        self.client = MongoClient(MONGO_URI)
        self.db = self.client[DB_NAME]
        self.question_collection = self.db[QUESTION_COLLECTION_NAME]
        self.student_collection = self.db[STUDENT_COLLECTION_NAME]
        self.schedule_collection = self.db[SCHEDULE_COLLECTION_NAME]

        self.section_index = 0
        self.question_index = 0
        self.sections = []
        self.current_question = None
        self.questions_status = []
        
        self.create_login_page()
        self.block_alt_tab()

    def setup_fullscreen(self):
        self.root.attributes('-fullscreen', True)  # Set to fullscreen
        self.root.overrideredirect(True)  # Remove window decorations
        self.root.attributes('-topmost', True)  # Keep the window on top of all others

        # Close Button
        close_button = tk.Button(self.root, text="X", font=("Helvetica", 16), command=self.close_window, bg='red', fg='white', bd=0, relief=tk.FLAT)
        close_button.place(relx=0.99, rely=0.01, anchor='ne')  # Place the button at the top-right corner

        self.root.bind("<Escape>", self.close_window_event)  # Bind the escape key to close the window

    def close_window(self):
        if messagebox.askyesno("Confirm Exit", "Do you want to end the exam?"):
            self.root.destroy()

    def close_window_event(self, event=None):
        self.close_window()
    
    
    def create_login_page(self):
    # Clear root window
        for widget in self.root.winfo_children():
            widget.destroy()

        # Get window dimensions
        window_width = 605
        window_height = 300

        # Get the screen width and height
        screen_width = self.root.winfo_screenwidth()
        screen_height = self.root.winfo_screenheight()

        # Calculate the x and y positions to center the window
        x = (screen_width // 2) - (window_width // 2)
        y = (screen_height // 2) - (window_height // 2)

        # Frame for login section, now centered
        login_frame = tk.Frame(self.root, bd=2, bg="white", relief=tk.RIDGE)
        login_frame.place(x=x, y=y, width=window_width, height=window_height)

        # Title Label
        title_lb1 = tk.Label(self.root, text="Student Login", font=("Verdana", 30, "bold"), fg="black", bg="white")
        title_lb1.place(x=x + 5, y=y - 70, width=590, height=70)

        # Email Label and Entry
        email_label = tk.Label(login_frame, text="Email:", font=("Arial", 15, "bold"), bg="white", fg="black")
        email_label.place(x=70, y=50)
        self.email_entry = tk.Entry(login_frame, width=30, font=("Arial", 15))
        self.email_entry.place(x=180, y=50)

        # Password Label and Entry
        password_label = tk.Label(login_frame, text="Password:", font=("Arial", 15, "bold"), bg="white", fg="black")
        password_label.place(x=70, y=100)
        self.password_entry = tk.Entry(login_frame, width=30, font=("Arial", 15), show='*')
        self.password_entry.place(x=180, y=100)

        # Login Button
        login_button = tk.Button(login_frame, text="Login", font=("Arial", 13, "bold"), bg="blue", fg="white", command=self.login)
        login_button.place(x=250, y=200)


   
    def login(self):
        email = self.email_entry.get()
        password = self.password_entry.get()

        if not email or not password:
            messagebox.showerror("Error", "Please enter both email and password.")
            return

        student = self.student_collection.find_one({"email": email, "password": password})

        if student:
        # Save the email and password of the logged-in student
            self.logged_in_student = student
            self.logged_in_student_email = email
            self.logged_in_student_password = password
            self.load_nearest_exam(student)
        else:
            messagebox.showerror("Error", "Invalid email or password.")

            

    def load_nearest_exam(self, student):
        current_time = datetime.now()
        current_datetime = datetime.combine(current_time.date(), time.min)  # Combine current date with minimum time (00:00)
        grace_period = timedelta(minutes=10)
        grace_period_end = current_time + grace_period

        # Debug print statements
        print(f"Current Time: {current_time}")
        print(f"Grace Period End: {grace_period_end}")

        # Convert current time to string for comparison
        current_time_str = current_time.strftime("%H:%M")
        grace_period_end_str = grace_period_end.strftime("%H:%M")

        # Convert current date to string for comparison
        current_date_str = current_time.strftime("%Y-%m-%d")
        grace_period_end_date_str = grace_period_end.strftime("%Y-%m-%d")

        # Find exams that are on or after the current datetime and within the grace period
        exams = list(self.schedule_collection.find({
            "$and": [
                {"date": {"$gte": current_date_str}},  # Check if the date is on or after the current date
                {
                    "$or": [
                        {"date": {"$gt": current_date_str}},  # Any exams after the current date
                        {"date": current_date_str, "time": {"$gte": current_time_str}},  # Exams on the current date after the current time
                        {"date": current_date_str, "time": {"$lte": grace_period_end_str}}  # Exams within the grace period
                    ]
                }
            ]
        }).sort("date", 1))

        # Debug print statement to check retrieved exams
        print(f"Found Exams: {exams}")
        
        if exams:
            
            nearest_exam = exams[0]
            question_paper_id = nearest_exam["questionPaper"]

            # Convert questionPaper_id to ObjectId if needed
            try:
                question_paper_id = ObjectId(question_paper_id)
            except Exception as e:
                print(f"Error converting question paper ID to ObjectId: {e}")

            # Debug print statement to check the ID being queried
            print(f"Question Paper ID: {question_paper_id}")

            question_paper = self.question_collection.find_one({"_id": question_paper_id})
            if question_paper:
                self.sections = question_paper.get("sections", [])
                if self.sections:
                    self.questions_status = ["Not-visited"] * sum(len(section["questions"]) for section in self.sections)
                    #self.start_exam(nearest_exam)
                    self.start_exam(nearest_exam, nearest_exam["_id"])

                else:
                    messagebox.showerror("Error", "No sections found in the question paper.")
            else:
                messagebox.showerror("Error", "Question paper not found.")
        else:
            messagebox.showinfo("No Exams", "There are no upcoming exams scheduled.")









    def start_exam(self, exam, exam_id):
        # Store exam ID for later use
        self.exam_id = exam_id
        # Clear root window
        for widget in self.root.winfo_children():
            widget.destroy()

        self.end_time = datetime.now() + timedelta(minutes=exam["duration"])

        # Load UI elements and show the first question
        self.load_exam_ui(exam)
        self.show_question()


    

    def load_exam_ui(self, exam):
        # Header with Timer, Instructions, and Home
        header_frame = tk.Frame(self.root, bg="black")
        header_frame.pack(fill=tk.X)

        tk.Label(header_frame, text=exam["examName"], font=("Verdana", 16), fg="white", bg="black").pack(side=tk.LEFT, padx=20, pady=10)
        
        self.timer_label = tk.Label(header_frame, text="Test Starts in: 00:00", font=("Verdana", 12), fg="white", bg="black")
        self.timer_label.pack(side=tk.RIGHT, padx=20)
        
        tk.Button(header_frame, text="Instructions", bg="gray", fg="white", font=("Arial", 10, "bold")).pack(side=tk.RIGHT, padx=10)
        tk.Button(header_frame, text="Home", bg="gray", fg="white", font=("Arial", 10, "bold")).pack(side=tk.RIGHT)

        # Subject Tabs (Buttons)
        subject_frame = tk.Frame(self.root, bg="#F8F8F8")
        subject_frame.pack(fill=tk.X, padx=20, pady=5)

       # subjects = ["General Awareness", "Maths", "Reasoning", "English Language"]
        #for subject in subjects:
        #    tk.Button(subject_frame, text=subject, bg="white", fg="black", font=("Arial", 10, "bold"), padx=20, pady=5).pack(side=tk.LEFT, padx=5)

        # Main Question and Options Area
        self.main_frame = tk.Frame(self.root, bg="white")
        self.main_frame.pack(padx=20, pady=20, fill=tk.BOTH, expand=True)

        # Left side for question and options
        self.question_frame = tk.Frame(self.main_frame, bg="white")
        self.question_frame.pack(side=tk.LEFT, padx=10, pady=20, fill=tk.BOTH, expand=True)

        # Question label
        self.question_label = tk.Label(self.question_frame, text="Question Text Here", wraplength=400, justify="left", font=("Verdana", 16), bg="white")
        self.question_label.pack(pady=(10, 20))

        # Choices Radiobuttons
        self.choices_var = tk.StringVar()
        self.choices_buttons = [tk.Radiobutton(self.question_frame, text="", variable=self.choices_var, value=i, font=("Verdana", 14), bg="white", activebackground="purple") for i in range(4)]
        for button in self.choices_buttons:
            button.pack(anchor="w", padx=20, pady=5)


        # Right side for question navigation
        nav_frame = tk.Frame(self.main_frame, bg="white")
        nav_frame.pack(side=tk.RIGHT, padx=10, pady=20, fill=tk.Y)

        # Display 25 questions in a 5x5 grid
        for i in range(1, 26):
            color = "gray"  # Default color for unanswered
            btn = tk.Button(nav_frame, text=str(i), font=("Arial", 12), bg=color, width=3, height=2)
            btn.grid(row=(i-1)//5, column=(i-1)%5, padx=5, pady=5)

        # Bottom Action Buttons
        bottom_frame = tk.Frame(self.root, bg="white")
        bottom_frame.pack(fill=tk.X, side=tk.BOTTOM, padx=20, pady=20)

        buttons = [
#            ("Review Later", self.review_later, "#FFA500"),
            ("Clear Response", self.clear_response, "#ADD8E6"),
            ("Previous", self.back, "#D3D3D3"),
            ("Save & Next", self.save_next, "#32CD32"),
            ("Submit", self.submit_paper, "#FF6347")
        ]

        for text, command, color in buttons:
            tk.Button(bottom_frame, text=text, command=command, bg=color, font=("Arial", 12, "bold"), padx=20, pady=10).pack(side=tk.LEFT, padx=10)

        self.update_timer()







    def show_question(self):
        """Display the current question based on the current section and question index."""
       
        """Display the current question based on the current section and question index."""
        section = self.sections[self.section_index]
        question = section["questions"][self.question_index]
        self.current_question = question

        # Update question label
        self.question_label.config(text=question["questionText"])

        # Update choices
        for i, choice in enumerate(question["choices"]):
            self.choices_buttons[i].config(text=choice)
            self.choices_buttons[i].deselect()  # Deselect all initially

        # If the student has previously answered, show their selection
        selected_choice = question.get("studentAnswer", None)
        if selected_choice is not None:
            self.choices_var.set(selected_choice)
            self.questions_status[self.question_index] = "Answered"
            

    def next_question(self):
        """Save the current response and move to the next question."""
        self.save_response()  # Save the current answer

        # Move to the next question in the current section
        if self.question_index < len(self.sections[self.section_index]["questions"]) - 1:
            self.question_index += 1
        else:
            # If at the end of the current section, move to the next section or end the exam
            if self.section_index < len(self.sections) - 1:
                self.section_index += 1
                self.question_index = 0  # Reset question index for the new section
            else:
                messagebox.showinfo("End of Exam", "You have reached the end of the exam.")
                self.submit_paper()  # Automatically submit the exam at the end

        self.show_question()  # Display the next question

    def save_response(self):
        """Save the current selected answer to the question."""
        selected_choice = self.choices_var.get()
        self.current_question["studentAnswer"] = selected_choice if selected_choice else None
        if selected_choice:
            self.questions_status[self.question_index] = "Answered"  # Mark as answered
        else:
            self.questions_status[self.question_index] = "Not-visited"  # If no answer selected
  # Mark as answered

    def clear_response(self):
        """Clear the selected answer for the current question."""
        self.choices_var.set("")  # Deselect the radio buttons
        self.current_question["studentAnswer"] = None  # Clear the stored answer
        self.questions_status[self.question_index] = "Not-visited"  # Update status

    def submit_paper(self):
        confirmation = messagebox.askyesno("Submit Paper", "Are you sure you want to submit your paper?")

        if confirmation:
            # Query student info
            student_info = self.student_collection.find_one(
                {"email": self.logged_in_student_email, "password": self.logged_in_student_password},
                {"email": 1, "name": 1, "roll_no": 1, "student_contact": 1, "course": 1,
                "academic_year": 1, "course_year": 1, "semester": 1, "division": 1}
            )

            if not student_info:
                messagebox.showerror("Error", "Student info not found.")
                return

            # Query exam info using self.exam_id (similar to how you queried student info)
            exam_info = self.schedule_collection.find_one({"_id": self.exam_id})

            if not exam_info:
                messagebox.showerror("Error", "Exam not found.")
                return

            # Prepare the exam attendance data
            exam_attended_data = {
                "exam": exam_info,  # Include the full exam details
                "studentdetails": student_info,
                "timestamp": datetime.now()
            }

            try:
                # Insert exam attendance
                self.db["exam_attended"].insert_one(exam_attended_data)
                messagebox.showinfo("Submitted", "Your exam attendance has been submitted successfully.")
            except Exception as e:
                messagebox.showerror("Error", f"Failed to submit exam attendance: {e}")
                return

            # Nest the exam details into score data
            score_data = {
                 "exam": exam_info,
                "exam_submission_time": datetime.now().strftime("%H:%M:%S"),
                "exam_given_date": datetime.now().strftime("%Y-%m-%d"),
                "student_info": student_info,
                "sections": [],
                "total_questions": 0,
                "correct_count": 0,
                "wrong_count": 0,
               
                    
                    
                
            }

            # Iterate through sections and questions
            for section in self.sections:
                section_data = {
                    "section_name": section["section"],
                    "questions": []
                }

                for question in section["questions"]:
                    score_data["total_questions"] += 1
                    selected_choice = question.get("studentAnswer", None)

                    if selected_choice is not None:
                        answer_index = int(selected_choice)
                        answer_text = question["choices"][answer_index] if answer_index < len(question["choices"]) else None
                    else:
                        answer_text = None

                    correct_answer = question.get("answer", None)

                    # Determine correctness
                    status = "Correct" if answer_text == correct_answer else "Wrong" if answer_text is not None else "Not Attempted"
                    if status == "Correct":
                        score_data["correct_count"] += 1
                    elif status == "Wrong":
                        score_data["wrong_count"] += 1

                    # Classify the question type
                    question_text = question["questionText"]
                    print(f"Classifying question: '{question_text}'")
                    question_type = classify_text(question_text)

                    # Log the result of classification
                    print(f"Classified question '{question_text}' as '{question_type}'")

                    # Append question data
                    question_data = {
                        "question": question_text,
                        "answer": answer_text,
                        "correctAnswer": correct_answer,
                        "status": status,
                        "difficultyLevel": question.get("difficultyLevel", "N/A"),
                        "questionType": question_type
                    }

                    print(f"Appending question data: {question_data}")  # Log the question data
                    section_data["questions"].append(question_data)

                score_data["sections"].append(section_data)

            # Log final score_data before insertion
            print("Final Score Data:", score_data)

            # Attempt to insert score data into the database
            try:
                self.db["score"].insert_one(score_data)
                messagebox.showinfo("Submitted", "Your exam has been submitted successfully.")
            except Exception as e:
                messagebox.showerror("Error", f"Failed to submit exam: {e}")
                return

            # Show performance summary
            summary_message = f"Total Questions: {score_data['total_questions']}\nCorrect Answers: {score_data['correct_count']}\nWrong Answers: {score_data['wrong_count']}\n"

            if score_data['total_questions'] > 0:
                summary_message += f"Score: {score_data['correct_count']}/{score_data['total_questions']} ({(score_data['correct_count'] / score_data['total_questions']) * 100:.2f}%)\n"

            messagebox.showinfo("Performance Summary", summary_message)
            self.root.quit()



    """
            # Show performance summary
            summary_message = f"Total Questions: {total_questions}\nCorrect Answers: {correct_count}\nWrong Answers: {wrong_count}\n"
            if total_questions > 0:
                summary_message += f"Score: {correct_count}/{total_questions} ({(correct_count / total_questions) * 100:.2f}%)\n\n"
                summary_message += "Average Correct Attempted Questions by Question Type:\n"
                for question_type, stats in score_data["question_types"].items():
                    avg_correct = stats['correct'] / stats['total'] if stats['total'] > 0 else 0
                    summary_message += f"{question_type.capitalize()}: {avg_correct:.2f} correct out of {stats['total']} attempted\n"

            messagebox.showinfo("Performance Summary", summary_message)
            self.root.quit()
"""



  # Close the application after submission

    

    def back(self):
        """Navigate to the previous question."""
        if self.question_index > 0:
            self.question_index -= 1
        else:
            if self.section_index > 0:
                self.section_index -= 1
                self.question_index = len(self.sections[self.section_index]["questions"]) - 1
        self.show_question()

    def save_next(self):
        """Save the current response and move to the next question."""
        self.save_response()
        self.next_question()

    """
    def submit_paper(self):
        confirmation = messagebox.askyesno("Submit Paper", "Are you sure you want to submit your paper?")
        if confirmation:
            # Perform any submission tasks here (e.g., save answers to the database)
            messagebox.showinfo("Submitted", "Your exam has been submitted successfully.")
            self.root.quit()
    """
    def update_timer(self):
        """Update the exam timer and handle the time limit."""
        remaining_time = self.end_time - datetime.now()

        if remaining_time <= timedelta(0):
            self.submit_paper()
            return

        minutes, seconds = divmod(remaining_time.seconds, 60)
        self.timer_label.config(text=f"Time Remaining: {minutes:02}:{seconds:02}")

        self.root.after(1000, self.update_timer)

    def block_alt_tab(self):
        # Block Alt+Tab and other specific key combinations
        # Windows only
        ctypes.windll.user32.RegisterHotKey(None, 1, win32con.MOD_ALT, win32con.VK_TAB)
        ctypes.windll.user32.RegisterHotKey(None, 2, win32con.MOD_ALT, win32con.VK_TAB)
        # You'll need to handle these hotkeys in a loop or separate thread to effectively block them.
        # This is a basic way to register hotkeys that you need to manually un-register.
if __name__ == "__main__":
    root = tk.Tk()
    app = ExamApp(root)
    root.mainloop()  