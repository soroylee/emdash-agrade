import { defineMiddleware } from "astro:middleware";
import { getEmDashCollection } from "emdash";

/**
 * 把后台「站点配置」读进 Astro.locals，供组件同步读取，
 * 避免每个用到配置的组件各自 await 查询。
 */
export const onRequest = defineMiddleware(async (context, next) => {
	// 后台与 API 路由不需要，跳过以省一次查询
	if (!context.url.pathname.startsWith("/_emdash")) {
		try {
			const { entries } = await getEmDashCollection("site_config", {
				limit: 1,
			});
			context.locals.siteConfig = (entries[0]?.data ?? {}) as SiteConfigData;
		} catch {
			context.locals.siteConfig = {};
		}
	}

	return next();
});
