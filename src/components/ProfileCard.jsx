function ProfileCard({ name, role, email, department, phone }) {
  return (
    <div className="card">
      <h2>{name}</h2>

      <p><strong>Role:</strong> {role}</p>

      <p><strong>Email:</strong> {email}</p>

      <p><strong>Department:</strong> {department}</p>

      <p><strong>Phone:</strong> {phone}</p>
    </div>
  );
}

export default ProfileCard;