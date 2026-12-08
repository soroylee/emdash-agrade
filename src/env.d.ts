/// <reference types="astro/client" />

/** 后台「站点配置」collection 的数据，由 src/middleware.ts 注入 */
interface SiteConfigData {
	whatsapp?: string;
	whatsapp_message?: string;
	xiangsu?: string;
}

declare namespace App {
	interface Locals {
		siteConfig?: SiteConfigData;
	}
}
