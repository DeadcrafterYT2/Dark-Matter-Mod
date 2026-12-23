package org.darkmatter.dark_matter_domain.block;

import net.minecraft.core.BlockPos;
import net.minecraft.network.chat.Component;
import net.minecraft.world.InteractionHand;
import net.minecraft.world.InteractionResult;
import net.minecraft.world.entity.player.Player;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.item.TooltipFlag;
import net.minecraft.world.level.BlockGetter;
import net.minecraft.world.level.Level;
import net.minecraft.world.level.block.Block;
import net.minecraft.world.level.block.EntityBlock;
import net.minecraft.world.level.block.entity.BlockEntity;
import net.minecraft.world.level.block.entity.BlockEntityTicker;
import net.minecraft.world.level.block.entity.BlockEntityType;
import net.minecraft.world.level.block.state.BlockState;
import net.minecraft.world.phys.BlockHitResult;
import org.darkmatter.dark_matter_domain.block.entity.DarkMatterGeneratorBlockEntity;
import org.darkmatter.dark_matter_domain.block.entity.ModBlockEntities;
import org.jetbrains.annotations.Nullable;

import java.util.List;

public class DarkMatterGeneratorBlock extends Block implements EntityBlock {
    public DarkMatterGeneratorBlock(Properties properties) {
        super(properties);
    }

    @Nullable
    @Override
    public BlockEntity newBlockEntity(BlockPos pos, BlockState state) {
        return new DarkMatterGeneratorBlockEntity(pos, state);
    }

    @Nullable
    @Override
    @SuppressWarnings("unchecked")
    public <T extends BlockEntity> BlockEntityTicker<T> getTicker(Level level, BlockState state, BlockEntityType<T> type) {
        if (level.isClientSide || type != ModBlockEntities.DARK_MATTER_GENERATOR.get()) {
            return null;
        }
        return (BlockEntityTicker<T>) (BlockEntityTicker<DarkMatterGeneratorBlockEntity>) DarkMatterGeneratorBlockEntity::serverTick;
    }

    @Override
    public InteractionResult use(BlockState state, Level level, BlockPos pos, Player player, InteractionHand hand, BlockHitResult hit) {
        if (hand != InteractionHand.MAIN_HAND) {
            return InteractionResult.PASS;
        }
        if (level.isClientSide) {
            return InteractionResult.SUCCESS;
        }

        BlockEntity blockEntity = level.getBlockEntity(pos);
        if (!(blockEntity instanceof DarkMatterGeneratorBlockEntity generator)) {
            player.sendSystemMessage(Component.translatable("message.darkmattermod.generator_missing"));
            return InteractionResult.CONSUME;
        }

        ItemStack held = player.getItemInHand(hand);
        if (held.is(org.darkmatter.dark_matter_domain.Dark_matter_domain.DARK_MATTER_STAR.get())) {
            if (generator.chargeFromStar()) {
                if (!player.getAbilities().instabuild) {
                    held.shrink(1);
                }
                player.sendSystemMessage(Component.translatable(
                        "message.darkmattermod.generator_charged",
                        generator.getEnergy(),
                        generator.getMaxEnergy()
                ));
            } else {
                player.sendSystemMessage(Component.translatable("message.darkmattermod.generator_full"));
            }
            return InteractionResult.CONSUME;
        }

        player.sendSystemMessage(Component.translatable(
                "message.darkmattermod.generator_status",
                generator.getEnergy(),
                generator.getMaxEnergy(),
                generator.countAdjacentStabilizers()
        ));
        return InteractionResult.CONSUME;
    }

    @Override
    public void appendHoverText(ItemStack stack, @Nullable BlockGetter level, List<Component> tooltip, TooltipFlag flag) {
        tooltip.add(Component.translatable("tooltip.darkmattermod.dark_matter_generator"));
    }
}
