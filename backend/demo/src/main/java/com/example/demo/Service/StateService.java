package com.example.demo.Service;

import com.example.demo.Entity.CategoryItem;
import com.example.demo.Entity.State;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class StateService {

    private final List<State> states;
    private final Map<String, State> idIndex;
    private final Map<String, State> slugIndex;

    public StateService() {
        this.states = buildMockStates();
        this.idIndex = states.stream().collect(Collectors.toMap(State::getId, s -> s));
        this.slugIndex = states.stream().collect(Collectors.toMap(StateService::toSlug, s -> s));
    }

    public List<State> getAllStates() {
        return Collections.unmodifiableList(states);
    }

    public Optional<State> getByIdOrSlug(String idOrSlug) {
        if (idIndex.containsKey(idOrSlug)) {
            return Optional.ofNullable(idIndex.get(idOrSlug));
        }
        return Optional.ofNullable(slugIndex.get(idOrSlug.toLowerCase(Locale.ROOT)));
    }

    private static String toSlug(State s) {
        return s.getName().toLowerCase(Locale.ROOT).replaceAll("[^a-z0-9]+", "-").replaceAll("(^-|-$)", "");
    }

    private List<State> buildMockStates() {
        List<State> list = new ArrayList<>();
        String[][] basic = new String[][]{
                {"1","Andhra Pradesh","Land of the divine coastline and rich cuisine.","https://images.unsplash.com/photo-1548013146-72479768bada?w=1200"},
                {"2","Arunachal Pradesh","Pristine valleys and vibrant tribal heritage.","https://images.unsplash.com/photo-1524499982521-1ffd58dd89ea?w=1200"},
                {"3","Assam","Tea gardens, Brahmaputra and rhythmic Bihu.","https://images.unsplash.com/photo-1562572159-4efc207f5aff?w=1200"},
                {"4","Bihar","Ancient seat of learning and spirituality.","https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200"},
                {"5","Chhattisgarh","Dense forests and classical folk arts.","https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200"},
                {"6","Goa","Sun, sand, sea and a Portuguese legacy.","https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200"},
                {"7","Gujarat","Vibrant Navratri and white salt deserts.","https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200"},
                {"8","Haryana","Rustic charm and spirited folk dances.","https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200"},
                {"9","Himachal Pradesh","Snowy peaks and tranquil valleys.","https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200"},
                {"10","Jharkhand","Waterfalls, forests and tribal culture.","https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=1200"},
                {"11","Karnataka","Temples, tech and rich Carnatic music.","https://images.unsplash.com/photo-1523905330026-b8bd1f5f320e?w=1200"},
                {"12","Kerala","Backwaters, Kathakali and lush greenery.","https://images.unsplash.com/photo-1580193769210-b8d1c049a7d9?w=1200"},
                {"13","Madhya Pradesh","Heart of India with wildlife and forts.","https://images.unsplash.com/photo-1548013146-72479768bada?w=1200"},
                {"14","Maharashtra","Caves, coasts and Bollywood flair.","https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1200"},
                {"15","Manipur","Classical dance and serene hills.","https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200"},
                {"16","Meghalaya","Living root bridges and misty cliffs.","https://images.unsplash.com/photo-1526481280698-8fcc13fd1b62?w=1200"},
                {"17","Mizoram","Rolling hills and melodious choirs.","https://images.unsplash.com/photo-1523905330026-b8bd1f5f320e?w=1200"},
                {"18","Nagaland","Hornbill fest and warrior traditions.","https://images.unsplash.com/photo-1482192505345-5655af888cc4?w=1200"},
                {"19","Odisha","Temple architecture and classical Odissi.","https://images.unsplash.com/photo-1477587458883-47145ed94245?w=1200"},
                {"20","Punjab","Bhangra beats and golden harvests.","https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200"},
                {"21","Rajasthan","Palaces, deserts and folk melodies.","https://images.unsplash.com/photo-1539650116574-75c0c6d73a6e?w=1200"},
                {"22","Sikkim","Monasteries and Himalayan vistas.","https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1200"},
                {"23","Tamil Nadu","Dravidian temples and Carnatic grandeur.","https://images.unsplash.com/photo-1580193769210-b8d1c049a7d9?w=1200"},
                {"24","Telangana","Deccan legacy and rich cuisine.","https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200"},
                {"25","Tripura","Royal palaces and lush landscapes.","https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1200"},
                {"26","Uttar Pradesh","Taj heritage and Ganga ghats.","https://images.unsplash.com/photo-1539650116574-75c0c6d73a6e?w=1200"},
                {"27","Uttarakhand","Devbhoomi of peaks and pilgrimages.","https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200"},
                {"28","West Bengal","Literature, Durga Puja and arts.","https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200"},
                {"29","Jammu and Kashmir","Paradise valleys and handicrafts.","https://images.unsplash.com/photo-1477587458883-47145ed94245?w=1200"}
        };

        for (String[] row : basic) {
            State s = new State();
            s.setId(row[0]);
            s.setName(row[1]);
            s.setDescription(row[2]);
            s.setImage(row[3]);

            // Default samples
            s.setTouristPlaces(sampleItems("Place"));
            s.setArts(sampleItems("Music/Dance"));
            s.setFestivals(sampleItems("Festival"));
            s.setFoods(sampleItems("Food"));

            // Provide richer place data for most states
            String name = row[1];
            if (name.equals("Kerala")) {
                s.setTouristPlaces(Arrays.asList(
                        place("Alleppey Backwaters", "Houseboats and tranquil canals.",
                                "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=60"),
                        place("Munnar", "Tea gardens wrapped in misty hills.",
                                "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=60"),
                        place("Kochi", "Historic Fort Kochi and Chinese fishing nets.",
                                "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?auto=format&fit=crop&w=1200&q=60")
                ));
            } else if (name.equals("Rajasthan")) {
                s.setTouristPlaces(Arrays.asList(
                        place("Jaipur", "Amber Fort and pink city charm.",
                                "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1200&q=60"),
                        place("Jaisalmer", "Golden dunes and Jaisalmer Fort.",
                                "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=60"),
                        place("Udaipur", "Lakeside palaces and romantic vistas.",
                                "https://images.unsplash.com/photo-1524499982521-1ffd58dd89ea?auto=format&fit=crop&w=1200&q=60")
                ));
            } else if (name.equals("Goa")) {
                s.setTouristPlaces(Arrays.asList(
                        place("Baga Beach", "Lively shacks and watersports.",
                                "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=60"),
                        place("Old Goa", "UNESCO churches with Portuguese legacy.",
                                "https://images.unsplash.com/photo-1545127398-14699f92334d?auto=format&fit=crop&w=1200&q=60"),
                        place("Dudhsagar Falls", "Spectacular monsoon cascade.",
                                "https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?auto=format&fit=crop&w=1200&q=60")
                ));
            } else if (name.equals("Uttar Pradesh")) {
                s.setTouristPlaces(Arrays.asList(
                        place("Taj Mahal, Agra", "Iconic marble mausoleum.",
                                "https://images.unsplash.com/photo-1587486913049-53fc8c2f1f85?auto=format&fit=crop&w=1200&q=60"),
                        place("Varanasi Ghats", "Ancient riverfront rituals on the Ganga.",
                                "https://images.unsplash.com/photo-1566836614473-0e27a2a47d9f?auto=format&fit=crop&w=1200&q=60"),
                        place("Lucknow Imambara", "Nawab-era architecture and culture.",
                                "https://images.unsplash.com/photo-1610557892470-5d6c5f7955da?auto=format&fit=crop&w=1200&q=60")
                ));
            } else if (name.equals("Maharashtra")) {
                s.setTouristPlaces(Arrays.asList(
                        place("Gateway of India, Mumbai", "Harbourfront arch-monument.",
                                "https://images.unsplash.com/photo-1589307004173-3c4e87b5a2b1?auto=format&fit=crop&w=1200&q=60"),
                        place("Ajanta Caves", "Ancient Buddhist rock-cut caves.",
                                "https://images.unsplash.com/photo-1600334129128-8eb8a51eec53?auto=format&fit=crop&w=1200&q=60"),
                        place("Mahabaleshwar", "Scenic Western Ghats hill station.",
                                "https://images.unsplash.com/photo-1593697821200-68b4b919f0b1?auto=format&fit=crop&w=1200&q=60")
                ));
            } else if (name.equals("Gujarat")) {
                s.setTouristPlaces(Arrays.asList(
                        place("Rann of Kutch", "Vast white salt desert.",
                                "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=60"),
                        place("Somnath Temple", "One of the twelve Jyotirlingas.",
                                "https://images.unsplash.com/photo-1593697821200-68b4b919f0b1?auto=format&fit=crop&w=1200&q=60"),
                        place("Gir National Park", "Home of the Asiatic lion.",
                                "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=60")
                ));
            } else if (name.equals("Tamil Nadu")) {
                s.setTouristPlaces(Arrays.asList(
                        place("Meenakshi Temple, Madurai", "Dravidian temple with towering gopurams.",
                                "https://images.unsplash.com/photo-1579514695885-756c8f5b52ff?auto=format&fit=crop&w=1200&q=60"),
                        place("Marina Beach, Chennai", "One of the longest urban beaches.",
                                "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=60"),
                        place("Ooty", "Queen of hill stations.",
                                "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=60")
                ));
            } else if (name.equals("Karnataka")) {
                s.setTouristPlaces(Arrays.asList(
                        place("Hampi", "UNESCO ruins and bouldered landscapes.",
                                "https://images.unsplash.com/photo-1600334129128-8eb8a51eec53?auto=format&fit=crop&w=1200&q=60"),
                        place("Mysore Palace", "Royal opulence and Dasara festival.",
                                "https://images.unsplash.com/photo-1579514695885-756c8f5b52ff?auto=format&fit=crop&w=1200&q=60"),
                        place("Coorg", "Coffee estates and misty hills.",
                                "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=60")
                ));
            } else if (name.equals("West Bengal")) {
                s.setTouristPlaces(Arrays.asList(
                        place("Victoria Memorial, Kolkata", "Marble monument and museum.",
                                "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?auto=format&fit=crop&w=1200&q=60"),
                        place("Darjeeling", "Tea gardens and Himalayan views.",
                                "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=60"),
                        place("Sundarbans", "Mangrove delta and Royal Bengal tigers.",
                                "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=60")
                ));
            } else if (name.equals("Jammu and Kashmir")) {
                s.setTouristPlaces(Arrays.asList(
                        place("Srinagar Dal Lake", "Shikaras and houseboats.",
                                "https://images.unsplash.com/photo-1545127398-14699f92334d?auto=format&fit=crop&w=1200&q=60"),
                        place("Gulmarg", "Ski slopes and meadows.",
                                "https://images.unsplash.com/photo-1518544887872-0676d514b3a2?auto=format&fit=crop&w=1200&q=60"),
                        place("Pahalgam", "Valleys and alpine vistas.",
                                "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=60")
                ));
            } else if (name.equals("Himachal Pradesh")) {
                s.setTouristPlaces(Arrays.asList(
                        place("Manali", "Snow-capped Himalayan resort town.",
                                "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=1200&q=60"),
                        place("Shimla", "Colonial charm and mall road.",
                                "https://images.unsplash.com/photo-1518544887872-0676d514b3a2?auto=format&fit=crop&w=1200&q=60"),
                        place("Spiti Valley", "High-altitude desert valley.",
                                "https://images.unsplash.com/photo-1545127398-14699f92334d?auto=format&fit=crop&w=1200&q=60")
                ));
            } else if (name.equals("Uttarakhand")) {
                s.setTouristPlaces(Arrays.asList(
                        place("Rishikesh", "Yoga capital by the Ganga.",
                                "https://images.unsplash.com/photo-1566836614473-0e27a2a47d9f?auto=format&fit=crop&w=1200&q=60"),
                        place("Nainital", "Emerald lake and hills.",
                                "https://images.unsplash.com/photo-1593697821200-68b4b919f0b1?auto=format&fit=crop&w=1200&q=60"),
                        place("Kedarnath", "Sacred Himalayan temple.",
                                "https://images.unsplash.com/photo-1600334129128-8eb8a51eec53?auto=format&fit=crop&w=1200&q=60")
                ));
            } else if (name.equals("Punjab")) {
                s.setTouristPlaces(Arrays.asList(
                        place("Golden Temple, Amritsar", "Spiritual Sikh shrine.",
                                "https://images.unsplash.com/photo-1610557892470-5d6c5f7955da?auto=format&fit=crop&w=1200&q=60"),
                        place("Wagah Border", "Flag ceremony on Indo-Pak border.",
                                "https://images.unsplash.com/photo-1587486913049-53fc8c2f1f85?auto=format&fit=crop&w=1200&q=60"),
                        place("Jallianwala Bagh", "Historic memorial park.",
                                "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=60")
                ));
            } else if (name.equals("Assam")) {
                s.setTouristPlaces(Arrays.asList(
                        place("Kaziranga", "UNESCO park with one-horned rhinos.",
                                "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=60"),
                        place("Majuli", "Largest river island.",
                                "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=1200&q=60"),
                        place("Guwahati", "Kamakhya temple and city views.",
                                "https://images.unsplash.com/photo-1523905330026-b8bd1f5f320e?auto=format&fit=crop&w=1200&q=60")
                ));
            } else if (name.equals("Odisha")) {
                s.setTouristPlaces(Arrays.asList(
                        place("Puri Jagannath", "Sacred coastal temple town.",
                                "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=60"),
                        place("Konark Sun Temple", "13th-century chariot temple.",
                                "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=60"),
                        place("Chilika Lake", "Brackish water lagoon and birds.",
                                "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=60")
                ));
            } else if (name.equals("Madhya Pradesh")) {
                s.setTouristPlaces(Arrays.asList(
                        place("Khajuraho", "UNESCO erotic temple sculptures.",
                                "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=60"),
                        place("Bandhavgarh", "Tiger reserve and forts.",
                                "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=60"),
                        place("Bhopal", "Lakes and heritage.",
                                "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=1200&q=60")
                ));
            }

            list.add(s);
        }
        return list;
    }

    private CategoryItem place(String name, String description, String image) {
        CategoryItem it = new CategoryItem();
        it.setName(name);
        it.setDescription(description);
        it.setImage(image);
        return it;
    }

    private List<CategoryItem> sampleItems(String prefix) {
        String[] imgs = new String[]{
                "https://images.unsplash.com/photo-1523905330026-b8bd1f5f320e?auto=format&fit=crop&w=800&q=60",
                "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=60",
                "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=60"
        };
        List<CategoryItem> list = new ArrayList<>();
        for (int i = 1; i <= 3; i++) {
            CategoryItem it = new CategoryItem();
            it.setName(prefix + " " + i);
            it.setDescription(prefix + " description " + i);
            it.setImage(imgs[(i-1) % imgs.length]);
            list.add(it);
        }
        return list;
    }
}


