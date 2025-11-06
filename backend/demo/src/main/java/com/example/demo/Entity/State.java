package com.example.demo.Entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.util.List;

@Document(collection = "states")
public class State {

    @Id
    private String id;
    private String name;
    private String description;
    private String image;

    private List<CategoryItem> festivals;
    private List<CategoryItem> foods;
    private List<CategoryItem> touristPlaces;
    private List<CategoryItem> arts;

    // Getters and Setters
    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }

    public List<CategoryItem> getFestivals() {
        return festivals;
    }

    public void setFestivals(List<CategoryItem> festivals) {
        this.festivals = festivals;
    }

    public List<CategoryItem> getFoods() {
        return foods;
    }

    public void setFoods(List<CategoryItem> foods) {
        this.foods = foods;
    }

    public List<CategoryItem> getTouristPlaces() {
        return touristPlaces;
    }

    public void setTouristPlaces(List<CategoryItem> touristPlaces) {
        this.touristPlaces = touristPlaces;
    }

    public List<CategoryItem> getArts() {
        return arts;
    }

    public void setArts(List<CategoryItem> arts) {
        this.arts = arts;
    }
}
