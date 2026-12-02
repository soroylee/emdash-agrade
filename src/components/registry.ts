import {
	getEmDashCollection,
	getSiteSettingsWithCacheHint,
} from "emdash";
import type { CacheHint, SiteSettings } from "emdash";
import { defineBlockComponents } from "emdash/ui";
import type { HomeLayoutBlock } from "../../emdash-env";

import DianZhaoBlock from "./DianZhaoBlock.astro";
import AboutBlock from "./AboutBlock.astro";
import ProductSliderBlock from "./ProductSliderBlock.astro";
import OrderingBlock from "./OrderingBlock.astro";
import BrandProductSliderBlock from "./BrandProductSliderBlock.astro";
import BuyTextBlock from "./BuyTextBlock.astro";
import BuyNoteBlock from "./BuyNoteBlock.astro";
import BuyTextImageBlock from "./BuyTextImageBlock.astro";
import CustomerShowBlock from "./CustomerShowBlock.astro";

/**
 * 「主页」collection 的 layout 字段可用的全部区块。
 * 新增区块时：seed 里加 blockType -> 这里加映射 -> 后台即可插入。
 */
export const homeBlockComponents = defineBlockComponents<HomeLayoutBlock>({
	dianzhao: DianZhaoBlock,
	about: AboutBlock,
	product_slider: ProductSliderBlock,
	ordering: OrderingBlock,
	brand_product_slider: BrandProductSliderBlock,
	buy_text: BuyTextBlock,
	buy_note: BuyNoteBlock,
	customer_show: CustomerShowBlock,
	buy_text_image: BuyTextImageBlock,
});

export interface HomePageData {
	layout: HomeLayoutBlock[];
	settings: Partial<SiteSettings>;
	cacheHint: CacheHint;
}

/**
 * 首页所有需要的数据统一在这里并发获取。
 *
 * 以后要加数据源（站点设置、菜单、分类等），往 Promise.all 里加一项即可，
 * 页面里始终只保留一次 await，不会散落到各个组件里。
 */
export async function loadHomePage(): Promise<HomePageData> {
	const [{ entries: homes }, { data: settings, cacheHint }] = await Promise.all([
		getEmDashCollection("home", { limit: 1 }),
		getSiteSettingsWithCacheHint(),
	]);

	return {
		layout: homes[0]?.data.layout ?? [],
		settings,
		cacheHint,
	};
}
