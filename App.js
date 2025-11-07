import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import "./global.css";

const App = () => {
  const [tareas, setTareas] = useState([
    { id: 1, texto: "Aprender React", completada: false },
    { id: 2, texto: "Aprender Tailwind", completada: true },
  ]);

  const [nuevaTarea, setNuevaTarea] = useState("");

  const agregarTarea = () => {
    if (nuevaTarea.trim() === "") return;

    const tarea = {
      id: Date.now(),
      texto: nuevaTarea,
      completada: false,
    };

    setTareas([...tareas, tarea]);
    setNuevaTarea("");
  };

  const toogleTarea = (id) => {
    setTareas(
      tareas.map((tarea) =>
        tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
      )
    );
  };

  const eliminarTarea = (id) => {
    setTareas(tareas.filter((tarea) => tarea.id !== id));
  };

  const tareasCompletadas = tareas.filter((item) => item.completada).length;
  const totalTareas = tareas.length;

  return (
    <ScrollView className="flex-1 bg-blue-100">
      <View className="p-6 pt-16">
        <View className="mb-8">
          <Text className="text-4xl font-bold text-gray-800 mb-2">
            Mis Tareas
          </Text>
          <Text className="text-lg text-gray-600">
            {tareasCompletadas} de {totalTareas} completadas
          </Text>

          <View className="flex-row mb-6">
            <TextInput
              className="flex-1 bg-white px-4 py-3 rounded-xl border-2 border-blue-200 text-black mr-3"
              placeholder="Escribe una nueva tarea"
              value={nuevaTarea}
              onChangeText={setNuevaTarea}
            />
            <TouchableOpacity
              className="bg-blue-600 px-6 py-3 rounded-xl justify-center"
              onPress={agregarTarea}
            >
              <Text className="text-white font-bold text-lg">Agregar</Text>
            </TouchableOpacity>
          </View>
        </View>

        {tareas.map((tarea) => (
          <View
            key={tarea.id}
            className="bg-white p-4 rounded-xl mb-3 flex-row items-center"
          >
            <TouchableOpacity
              className={`w-6 h-6 rounded-full border-2 mr-4 items-center justify-center ${
                tarea.completada
                  ? "bg-blue-600 border-blue-600"
                  : "border-gray-300"
              }`}
              onPress={() => toogleTarea(tarea.id)}
            >
              {tarea.completada && (
                <Text className="text-white text-xs">✓</Text>
              )}
            </TouchableOpacity>

            <Text
              className={`flex-1 text-base ${tarea.completada ? "line-through text-gray-400" : "text-gray-800"}`}
            >
              {tarea.texto}
            </Text>

            <TouchableOpacity
              className="bg-red-100 px-3 py-2 rounded-lg"
              onPress={() => eliminarTarea(tarea.id)}
            >
              <Text className="text-red-600">🗑️</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

export default App;
