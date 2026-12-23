package org.darkmatter.dark_matter_domain;

import net.minecraftforge.common.ForgeConfigSpec;
import net.minecraftforge.eventbus.api.SubscribeEvent;
import net.minecraftforge.fml.common.Mod;
import net.minecraftforge.fml.event.config.ModConfigEvent;

@Mod.EventBusSubscriber(modid = Dark_matter_domain.MODID, bus = Mod.EventBusSubscriber.Bus.MOD)
public class Config {
    private static final ForgeConfigSpec.Builder BUILDER = new ForgeConfigSpec.Builder();

    private static final ForgeConfigSpec.IntValue GENERATE_PER_TICK = BUILDER
            .comment("Forge Energy produced by a Dark Matter Generator each tick.")
            .defineInRange("generatePerTick", 20, 0, 10000);

    private static final ForgeConfigSpec.IntValue STABILIZER_BONUS = BUILDER
            .comment("Extra Forge Energy per tick for each Dark Matter Stabilizer touching the generator.")
            .defineInRange("stabilizerBonus", 10, 0, 10000);

    private static final ForgeConfigSpec.IntValue MAX_ENERGY = BUILDER
            .comment("Maximum Forge Energy a Dark Matter Generator can store.")
            .defineInRange("maxEnergy", 100000, 1000, 10000000);

    private static final ForgeConfigSpec.IntValue STAR_CHARGE = BUILDER
            .comment("Forge Energy added when a Dark Matter Star is used on a generator.")
            .defineInRange("starCharge", 5000, 0, 10000000);

    static final ForgeConfigSpec SPEC = BUILDER.build();

    public static int generatePerTick = 20;
    public static int stabilizerBonus = 10;
    public static int maxEnergy = 100000;
    public static int starCharge = 5000;

    @SubscribeEvent
    static void onLoad(final ModConfigEvent event) {
        if (event.getConfig().getSpec() != SPEC) {
            return;
        }
        generatePerTick = GENERATE_PER_TICK.get();
        stabilizerBonus = STABILIZER_BONUS.get();
        maxEnergy = MAX_ENERGY.get();
        starCharge = STAR_CHARGE.get();
    }
}
