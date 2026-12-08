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
			const { entries, cacheHint } = await getEmDashCollection("site_config", {
				limit: 1,
			});
			// 让 / 的路由缓存带上 site_config tag，后台改配置后立即失效
			context.cache.set(cacheHint);
			context.locals.siteConfig = (entries[0]?.data ?? {}) as SiteConfigData;
		} catch {
			context.locals.siteConfig = {};
		}
	}

	return next();
});
