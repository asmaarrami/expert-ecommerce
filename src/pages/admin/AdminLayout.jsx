import AdminSidebar from "../../components/AdminSidebar";
import AdminHeader from "../../components/AdminHeader";
import "../../css/admin.css";

function AdminLayout({ children }) {

  return (
    <div className="admin-container">

      <AdminSidebar />

      <div className="admin-main">

        <AdminHeader />

        <main className="admin-content">
          {children}
        </main>

      </div>

    </div>
  );
}

export default AdminLayout;