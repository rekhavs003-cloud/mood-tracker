
package com.example.moodtracker.controller;

import com.example.moodtracker.model.MoodEntry;
import com.example.moodtracker.repository.MoodEntryRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/moods")
@CrossOrigin(origins = "http://localhost:5173")
public class MoodEntryController {

    private final MoodEntryRepository moodEntryRepository;

    public MoodEntryController(MoodEntryRepository moodEntryRepository) {
        this.moodEntryRepository = moodEntryRepository;
    }

    @GetMapping
    public List<MoodEntry> getAllMoods() {
        return moodEntryRepository.findAll();
    }

    @GetMapping("/{id}")
    public MoodEntry getMoodById(@PathVariable Long id) {
        return moodEntryRepository.findById(id).orElse(null);
    }

    @PostMapping
    public MoodEntry createMood(@RequestBody MoodEntry moodEntry) {
        return moodEntryRepository.save(moodEntry);
    }

    @PutMapping("/{id}")
    public MoodEntry updateMood(@PathVariable Long id,
                                @RequestBody MoodEntry updatedMood) {
        return moodEntryRepository.findById(id).map(mood -> {
            mood.setMood(updatedMood.getMood());
            mood.setEnergyLevel(updatedMood.getEnergyLevel());
            mood.setNote(updatedMood.getNote());
            mood.setDate(updatedMood.getDate());
            return moodEntryRepository.save(mood);
        }).orElse(null);
    }

    @DeleteMapping("/{id}")
    public void deleteMood(@PathVariable Long id) {
        moodEntryRepository.deleteById(id);
    }
}
