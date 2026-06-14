import axios from "axios";
import { useState } from "react";

function Admin() {
  const [form, setForm] = useState({
    name: "",
    job: "",
    address: "",
    image: "",
    whatsapp: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post(
      "http://localhost:5000/api/workers",
      form
    );

    alert("تم إضافة الفني");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="اسم الفني"
        onChange={(e) =>
          setForm({
            ...form,
            name: e.target.value,
          })
        }
      />

      <input
        placeholder="المهنة"
        onChange={(e) =>
          setForm({
            ...form,
            job: e.target.value,
          })
        }
      />

      <input
        placeholder="العنوان"
        onChange={(e) =>
          setForm({
            ...form,
            address: e.target.value,
          })
        }
      />

      <input
        placeholder="رابط الصورة"
        onChange={(e) =>
          setForm({
            ...form,
            image: e.target.value,
          })
        }
      />

      <input
        placeholder="واتساب"
        onChange={(e) =>
          setForm({
            ...form,
            whatsapp: e.target.value,
          })
        }
      />

      <button>
        إضافة
      </button>
    </form>
  );
}

export default Admin;