import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase/config";

const COLLECTION_NAME = "productos";

function normalizeProduct(rawDoc) {
  const data = rawDoc.data();
  return {
    id: rawDoc.id,
    title: data.title ?? data.nombre ?? "",
    price: Number(data.price ?? data.precio ?? 0),
    category: data.category ?? data.categoria ?? "",
    image: data.image ?? data.imagen ?? "",
    description: data.description ?? data.descripcion ?? "",
  };
}

export async function getProducts() {
  const snapshot = await getDocs(collection(db, COLLECTION_NAME));
  return snapshot.docs.map(normalizeProduct);
}

export async function getProductById(id) {
  if (!id) return null;
  const docRef = doc(db, COLLECTION_NAME, id);
  const snapshot = await getDoc(docRef);
  if (!snapshot.exists()) return null;
  return normalizeProduct(snapshot);
}

export async function createProduct(productData) {
  const docRef = await addDoc(collection(db, COLLECTION_NAME), {
    title: productData.title.trim(),
    price: Number(productData.price),
    category: (productData.category || "").trim(),
    image: (productData.image || "").trim(),
    description: (productData.description || "").trim(),
  });
  return docRef.id;
}

export async function updateProduct(id, productData) {
  const productRef = doc(db, COLLECTION_NAME, id);
  await updateDoc(productRef, {
    title: productData.title.trim(),
    price: Number(productData.price),
    category: (productData.category || "").trim(),
    image: (productData.image || "").trim(),
    description: (productData.description || "").trim(),
  });
}

export async function deleteProduct(id) {
  const productRef = doc(db, COLLECTION_NAME, id);
  await deleteDoc(productRef);
}