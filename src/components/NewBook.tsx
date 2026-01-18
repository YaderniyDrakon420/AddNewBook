import { useState } from "react"
import type { ChangeEvent, FormEvent } from "react"
import './NewBook.css'

type BookData = {
    title: string
    author: string
    ISBN: string
    price: string
    image: string
    description: string
    isexist: boolean
}

type Errors = {
    title?: string
    author?: string
    ISBN?: string
    price?: string
    image?: string
    description?: string
    isexist?: boolean
}

const NewBook = () => {
    const [bookData, setBookData] = useState<BookData>({
        title: "",
        author: "",
        ISBN: "",
        price: "",
        image: "",
        description: "",
        isexist: false
    })

    const [errors, setErrors] = useState<Errors>({})

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target

        setBookData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }))

        setErrors((prev) => ({
            ...prev,
            [name]: undefined,
        }))
    }

    const validate = (): boolean => {
        const newErrors: Errors = {};

        if(!bookData.title) {
            newErrors.title = "Назва обов'язкова"
        }

        if(!bookData.author) {
            newErrors.author = "Автор обов'язковий"
        }

        if(!bookData.ISBN) {
            newErrors.ISBN = "ISBN обов'язкове"
        }

        if (!bookData.price) {
            newErrors.price = "Ціна обов'язкова"
        } else if (!/^\d+(\.\d+)?$/.test(bookData.price)) {
            newErrors.price = "Ціна має бути числом або числом з точкою"
        }

        if(!bookData.image) {
            newErrors.image = "Зображення обов'язкове"
        }

        if(!bookData.description) {
            newErrors.description = "Опис обов'язковий"
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
}
    const handleSubmit = (e:FormEvent) => {
        e.preventDefault();

        if (!validate()) return;

        const result = `
            Назва: ${bookData.title}
            Автор: ${bookData.author}
            ISBN: ${bookData.ISBN}
            Ціна: ${bookData.price}
            Зображення: ${bookData.image}
            Опис: ${bookData.description}
            Є в наявності: ${bookData.isexist ? "Так" : "Ні"}
            `;

        alert(result);
    }

    return (
    <div className="register-wrapper">
    <div className="register-card">

      <form noValidate onSubmit={handleSubmit} className="register-form">
        <h2 className="form-title">Нова книга</h2>

        <div className="form-group">
          <input
            type="text"
            name="title"
            placeholder="Title"
            value={bookData.title}
            onChange={handleChange}
          />
          {errors.title && <p className="error">{errors.title}</p>}
        </div>

        <div className="form-group">
          <input
            type="text"
            name="author"
            placeholder="Author"
            value={bookData.author}
            onChange={handleChange}
          />
          {errors.author && <p className="error">{errors.author}</p>}
        </div>

        <div className="form-group">
          <input
            type="text"
            name="ISBN"
            placeholder="ISBN"
            value={bookData.ISBN}
            onChange={handleChange}
          />
          {errors.ISBN && <p className="error">{errors.ISBN}</p>}
        </div>

        <div className="form-group">
        <input
          type="text"
          name="price"
          placeholder="Price"
          value={bookData.price}
          onChange={handleChange}
        />
        {errors.price && <p className="error">{errors.price}</p>}
      </div>

        <div className="form-group">
          <input
            type="text"
            name="image"
            placeholder="Image"
            value={bookData.image}
            onChange={handleChange}
          />
          {errors.image && <p className="error">{errors.image}</p>}
        </div>

        <div className="form-group">
          <input
            type="text"
            name="description"
            placeholder="Description"
            value={bookData.description}
            onChange={handleChange}
          />
          {errors.description && (
            <p className="error">{errors.description}</p>
          )}
        </div>

        <div className="form-group">
        <label>
            <input
            type="checkbox"
            name="isexist"
            checked={bookData.isexist}
            onChange={handleChange}
            />
            Книга є в наявності
        </label>
        </div>

        <button type="submit">Зберегти</button>
      </form>

    </div>
  </div>
    )
}

export default NewBook
