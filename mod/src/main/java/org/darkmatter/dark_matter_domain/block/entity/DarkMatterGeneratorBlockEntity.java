package org.darkmatter.dark_matter_domain.block.entity;

import net.minecraft.core.BlockPos;
import net.minecraft.core.Direction;
import net.minecraft.nbt.CompoundTag;
import net.minecraft.world.level.Level;
import net.minecraft.world.level.block.entity.BlockEntity;
import net.minecraft.world.level.block.state.BlockState;
import net.minecraftforge.common.capabilities.Capability;
import net.minecraftforge.common.capabilities.ForgeCapabilities;
import net.minecraftforge.common.util.LazyOptional;
import org.darkmatter.dark_matter_domain.Config;
import org.darkmatter.dark_matter_domain.Dark_matter_domain;
import org.jetbrains.annotations.NotNull;
import org.jetbrains.annotations.Nullable;

public class DarkMatterGeneratorBlockEntity extends BlockEntity {
    private final GeneratorEnergyStorage energy = new GeneratorEnergyStorage(Config.maxEnergy);
    private final LazyOptional<GeneratorEnergyStorage> energyOptional = LazyOptional.of(() -> energy);

    public DarkMatterGeneratorBlockEntity(BlockPos pos, BlockState state) {
        super(ModBlockEntities.DARK_MATTER_GENERATOR.get(), pos, state);
    }

    public static void serverTick(Level level, BlockPos pos, BlockState state, DarkMatterGeneratorBlockEntity generator) {
        generator.energy.resize(Config.maxEnergy);
        int produced = Config.generatePerTick + generator.countAdjacentStabilizers() * Config.stabilizerBonus;
        if (generator.energy.generate(produced) > 0) {
            generator.setChanged();
        }
    }

    public int getEnergy() {
        return energy.getEnergyStored();
    }

    public int getMaxEnergy() {
        energy.resize(Config.maxEnergy);
        return energy.getMaxEnergyStored();
    }

    public boolean chargeFromStar() {
        energy.resize(Config.maxEnergy);
        if (energy.getEnergyStored() >= energy.getMaxEnergyStored() || Config.starCharge <= 0) {
            return false;
        }
        energy.generate(Config.starCharge);
        setChanged();
        return true;
    }

    public int countAdjacentStabilizers() {
        if (level == null) {
            return 0;
        }
        int count = 0;
        for (Direction direction : Direction.values()) {
            if (level.getBlockState(worldPosition.relative(direction)).is(Dark_matter_domain.DARK_MATTER_STABILIZER.get())) {
                count++;
            }
        }
        return count;
    }

    @Override
    protected void saveAdditional(CompoundTag tag) {
        super.saveAdditional(tag);
        tag.putInt("Energy", energy.getEnergyStored());
    }

    @Override
    public void load(CompoundTag tag) {
        super.load(tag);
        energy.resize(Config.maxEnergy);
        energy.setStored(tag.getInt("Energy"));
    }

    @Override
    public @NotNull <T> LazyOptional<T> getCapability(@NotNull Capability<T> cap, @Nullable Direction side) {
        if (cap == ForgeCapabilities.ENERGY) {
            return energyOptional.cast();
        }
        return super.getCapability(cap, side);
    }

    @Override
    public void invalidateCaps() {
        super.invalidateCaps();
        energyOptional.invalidate();
    }
}
