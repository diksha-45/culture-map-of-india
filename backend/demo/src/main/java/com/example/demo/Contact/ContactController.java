package com.example.demo.Contact;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001", "http://localhost:3002"})
public class ContactController {

    private final ContactService contactService;

    public ContactController(ContactService contactService) {
        this.contactService = contactService;
    }

    @PostMapping
    public ResponseEntity<Void> submit(@RequestBody ContactMessage message) {
        contactService.save(message);
        return ResponseEntity.ok().build();
    }

    @GetMapping
    public List<ContactMessage> list() {
        return contactService.getAll();
    }
}


