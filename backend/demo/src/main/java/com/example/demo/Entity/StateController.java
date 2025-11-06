package com.example.demo.Entity;

import com.example.demo.Service.StateService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/states")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001", "http://localhost:3002"})
public class StateController {

    private final StateService stateService;

    public StateController(StateService stateService) {
        this.stateService = stateService;
    }

    @GetMapping
    public List<State> getAllStates() {
        return stateService.getAllStates();
    }

    @GetMapping("/{idOrSlug}")
    public State getStateByIdOrSlug(@PathVariable String idOrSlug) {
        return stateService.getByIdOrSlug(idOrSlug).orElse(null);
    }
}
