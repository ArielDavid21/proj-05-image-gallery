import { View, Text, Image, FlatList, StyleSheet, Dimensions } from "react-native";

const images = [
  { id: "1", uri: "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d" },
  { id: "2", uri: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e" },
  { id: "3", uri: "https://images.unsplash.com/photo-1494790108377-be9c29b29330" },
  { id: "4", uri: "https://images.unsplash.com/photo-1519681393784-d120267933ba" },
  { id: "5", uri: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee" },
  { id: "6", uri: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e" },
  { id: "7", uri: "https://images.unsplash.com/photo-1506744038136-46273834b3fb" },
  { id: "8", uri: "https://images.unsplash.com/photo-1517511620798-cec17d428bc0" },
];

// calculate width dynamically so two fit side-by-side
const windowWidth = Dimensions.get("window").width;
const imageSize = windowWidth / 2 - 20; // margin included

export default function ImageGallery() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📸 Image Gallery</Text>
      <FlatList
        data={images}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={({ item }) => (
          <Image source={{ uri: item.uri }} style={styles.image} />
        )}
        contentContainerStyle={styles.gallery}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingTop: 20 },
  title: { fontSize: 22, fontWeight: "bold", textAlign: "center", marginBottom: 15 },
  gallery: { paddingHorizontal: 10 },
  image: {
    width: imageSize,
    height: 150,
    margin: 5,
    borderRadius: 10,
  },
});
