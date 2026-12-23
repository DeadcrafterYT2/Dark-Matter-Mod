package org.darkmatter.dark_matter_domain.block.entity;

import net.minecraftforge.energy.EnergyStorage;

public class GeneratorEnergyStorage extends EnergyStorage {
    public GeneratorEnergyStorage(int capacity) {
        super(capacity, 0, capacity);
    }

    public int generate(int amount) {
        if (amount <= 0 || energy >= capacity) {
            return 0;
        }
        int added = Math.min(capacity - energy, amount);
        energy += added;
        return added;
    }

    public void setStored(int amount) {
        energy = Math.max(0, Math.min(capacity, amount));
    }

    public void resize(int newCapacity) {
        capacity = Math.max(1, newCapacity);
        maxExtract = capacity;
        if (energy > capacity) {
            energy = capacity;
        }
    }
}
