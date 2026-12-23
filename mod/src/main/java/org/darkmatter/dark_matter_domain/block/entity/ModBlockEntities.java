package org.darkmatter.dark_matter_domain.block.entity;

import net.minecraft.world.level.block.entity.BlockEntityType;
import net.minecraftforge.registries.DeferredRegister;
import net.minecraftforge.registries.ForgeRegistries;
import net.minecraftforge.registries.RegistryObject;
import org.darkmatter.dark_matter_domain.Dark_matter_domain;
import org.darkmatter.dark_matter_domain.block.ModBlocks;

public class ModBlockEntities {
    public static final DeferredRegister<BlockEntityType<?>> BLOCK_ENTITIES =
            DeferredRegister.create(ForgeRegistries.BLOCK_ENTITY_TYPES, Dark_matter_domain.MODID);

    public static final RegistryObject<BlockEntityType<DarkMatterGeneratorBlockEntity>> DARK_MATTER_GENERATOR =
            BLOCK_ENTITIES.register("dark_matter_generator",
                    () -> BlockEntityType.Builder.of(DarkMatterGeneratorBlockEntity::new,
                            ModBlocks.DARK_MATTER_GENERATOR.get()).build(null));
}
