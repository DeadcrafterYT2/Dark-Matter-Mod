package org.darkmatter.dark_matter_domain.block;

import net.minecraft.world.level.block.Block;
import org.darkmatter.dark_matter_domain.Dark_matter_domain;

import java.util.function.Supplier;

public class ModBlocks {
    public static final Supplier<Block> DARK_MATTER_GENERATOR = () -> Dark_matter_domain.DARK_MATTER_GENERATOR.get();
    public static final Supplier<Block> DARK_MATTER_STABILIZER = () -> Dark_matter_domain.DARK_MATTER_STABILIZER.get();
}
