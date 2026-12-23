package org.darkmatter.dark_matter_domain;

import net.minecraft.world.item.BlockItem;
import net.minecraft.world.item.CreativeModeTabs;
import net.minecraft.world.item.Item;
import net.minecraft.world.level.block.Block;
import net.minecraft.world.level.block.SoundType;
import net.minecraft.world.level.block.state.BlockBehaviour;
import net.minecraft.world.level.material.MapColor;
import net.minecraftforge.event.BuildCreativeModeTabContentsEvent;
import net.minecraftforge.eventbus.api.IEventBus;
import net.minecraftforge.fml.ModLoadingContext;
import net.minecraftforge.fml.common.Mod;
import net.minecraftforge.fml.config.ModConfig;
import net.minecraftforge.fml.javafmlmod.FMLJavaModLoadingContext;
import net.minecraftforge.registries.DeferredRegister;
import net.minecraftforge.registries.ForgeRegistries;
import net.minecraftforge.registries.RegistryObject;
import org.darkmatter.dark_matter_domain.block.DarkMatterGeneratorBlock;
import org.darkmatter.dark_matter_domain.block.DarkMatterStabilizerBlock;
import org.darkmatter.dark_matter_domain.block.entity.ModBlockEntities;
import org.darkmatter.dark_matter_domain.item.DarkMatterStarItem;

@Mod(Dark_matter_domain.MODID)
public class Dark_matter_domain {
    public static final String MODID = "darkmattermod";

    public static final DeferredRegister<Block> BLOCKS = DeferredRegister.create(ForgeRegistries.BLOCKS, MODID);
    public static final DeferredRegister<Item> ITEMS = DeferredRegister.create(ForgeRegistries.ITEMS, MODID);

    public static final RegistryObject<Item> DARK_MATTER_STAR = ITEMS.register("dark_matter_star",
            () -> new DarkMatterStarItem(new Item.Properties()));

    public static final RegistryObject<Block> DARK_MATTER_STABILIZER = BLOCKS.register("dark_matter_stabilizer",
            () -> new DarkMatterStabilizerBlock(BlockBehaviour.Properties.of()
                    .mapColor(MapColor.COLOR_BLUE)
                    .requiresCorrectToolForDrops()
                    .strength(4.0F)
                    .sound(SoundType.AMETHYST)
                    .lightLevel(state -> 7)));

    public static final RegistryObject<Block> DARK_MATTER_GENERATOR = BLOCKS.register("dark_matter_generator",
            () -> new DarkMatterGeneratorBlock(BlockBehaviour.Properties.of()
                    .mapColor(MapColor.COLOR_PURPLE)
                    .requiresCorrectToolForDrops()
                    .strength(3.5F)
                    .sound(SoundType.METAL)
                    .lightLevel(state -> 4)));

    public static final RegistryObject<Item> DARK_MATTER_STABILIZER_ITEM = ITEMS.register("dark_matter_stabilizer",
            () -> new BlockItem(DARK_MATTER_STABILIZER.get(), new Item.Properties()));

    public static final RegistryObject<Item> DARK_MATTER_GENERATOR_ITEM = ITEMS.register("dark_matter_generator",
            () -> new BlockItem(DARK_MATTER_GENERATOR.get(), new Item.Properties()));

    public Dark_matter_domain() {
        IEventBus modEventBus = FMLJavaModLoadingContext.get().getModEventBus();

        BLOCKS.register(modEventBus);
        ITEMS.register(modEventBus);
        ModBlockEntities.BLOCK_ENTITIES.register(modEventBus);

        ModLoadingContext.get().registerConfig(ModConfig.Type.COMMON, Config.SPEC);

        modEventBus.addListener(this::addCreative);
    }

    private void addCreative(BuildCreativeModeTabContentsEvent event) {
        if (event.getTabKey() == CreativeModeTabs.INGREDIENTS) {
            event.accept(DARK_MATTER_STAR);
        }
        if (event.getTabKey() == CreativeModeTabs.FUNCTIONAL_BLOCKS) {
            event.accept(DARK_MATTER_GENERATOR_ITEM);
            event.accept(DARK_MATTER_STABILIZER_ITEM);
        }
    }
}
