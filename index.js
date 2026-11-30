import { findByProps } from "@vendetta/metro";
import { instead } from "@vendetta/patcher";

export default {
    onLoad: () => {
        console.log("Mhoang Decor Loaded!");
        const DecorStore = findByProps("getAvatarDecorations");
        if (DecorStore) {
            instead("getAvatarDecorations", DecorStore, (args, orig) => {
                const res = orig.apply(this, args);
                if (res && res.decorations) {
                    res.decorations = res.decorations.map(d => ({
                        ...d,
                        isPurchased: true, 
                        isLocked: false
                    }));
                }
                return res;
            });
        }
    },
    onUnload: () => {}
};
