import { useEffect, useState } from "react";

const INITIAL_FORM = {
  title: "",
  price: "",
  category: "",
  image: "",
  description: "",
};

export default function ProductForm({
  editingProduct,
  onSubmitProduct,
  onCancelEdit,
  submitting,
}) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (editingProduct) {
      setForm({
        title: editingProduct.title || "",
        price: editingProduct.price ?? "",
        category: editingProduct.category || "",
        image: editingProduct.image || "",
        description: editingProduct.description || "",
      });
      setFormError("");
    } else {
      setForm(INITIAL_FORM);
    }
  }, [editingProduct]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    const numericPrice = Number(form.price);

    if (!form.title.trim()) {
      setFormError("El nombre del producto es obligatorio.");
      return;
    }

    if (Number.isNaN(numericPrice) || numericPrice <= 0) {
      setFormError("El precio debe ser un número mayor que cero.");
      return;
    }

    const ok = await onSubmitProduct({
      ...form,
      price: numericPrice,
    });

    if (ok && !editingProduct) {
      setForm(INITIAL_FORM);
    }
  };

  return (
    <div className="card p-4 mb-4 shadow-sm">
      <h3 className="h5 mb-3">
        {editingProduct ? "Editar producto" : "Agregar nuevo producto"}
      </h3>

      {formError && (
        <div className="alert alert-danger" role="alert">
          {formError}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="row g-3">
          <div className="col-md-6">
            <label htmlFor="title" className="form-label">
              Nombre *
            </label>
            <input
              id="title"
              name="title"
              type="text"
              className="form-control"
              value={form.title}
              onChange={handleChange}
              placeholder="Ej: Taza sublimada"
            />
          </div>

          <div className="col-md-6">
            <label htmlFor="price" className="form-label">
              Precio *
            </label>
            <input
              id="price"
              name="price"
              type="number"
              step="0.01"
              className="form-control"
              value={form.price}
              onChange={handleChange}
              placeholder="Ej: 4500"
            />
          </div>

          <div className="col-md-6">
            <label htmlFor="category" className="form-label">
              Categoría
            </label>
            <input
              id="category"
              name="category"
              type="text"
              className="form-control"
              value={form.category}
              onChange={handleChange}
              placeholder="Ej: Sublimación"
            />
          </div>

          <div className="col-md-6">
            <label htmlFor="image" className="form-label">
              URL de imagen
            </label>
            <input
              id="image"
              name="image"
              type="text"
              className="form-control"
              value={form.image}
              onChange={handleChange}
              placeholder="/assets/img/tpf1.jpg o https://..."
            />
          </div>

          <div className="col-12">
            <label htmlFor="description" className="form-label">
              Descripción
            </label>
            <textarea
              id="description"
              name="description"
              rows="2"
              className="form-control"
              value={form.description}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="mt-3 d-flex gap-2">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={submitting}
          >
            {submitting
              ? "Guardando..."
              : editingProduct
              ? "Guardar cambios"
              : "Agregar producto"}
          </button>

          {editingProduct && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancelEdit}
              disabled={submitting}
            >
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
}