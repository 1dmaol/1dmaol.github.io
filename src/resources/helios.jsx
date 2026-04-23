import { useTranslation } from "react-i18next";
import { HELIOS_AI, HELIOS_ANALYTICS, HELIOS_CALENDAR, HELIOS_LEADER_ATTENDANCES, HELIOS_LEADER_HOME, HELIOS_LEADER_MEMBERS, HELIOS_LEADER_SHOP, HELIOS_MEMBER_ACCOUNTS, HELIOS_MEMBER_ADDITIONAL, HELIOS_MEMBER_MEMBERSHIPS, HELIOS_MEMBER_RESERVATIONS, HELIOS_MEMBER_SHOP, HELIOS_SHOP } from "../consts/images";



export const HeliosScenarios = () => {
	const { t } = useTranslation()

	return [
		{
			index: 0,
			title: t("helios_scenario_manager"),
			subtitle: t("helios_scenario_manager_subtitle"),
			features: [
				{
					name: t("helios_feature_ai"),
					description: t("helios_feature_ai_desc"),
					imageKey: HELIOS_AI,
					className: "lg:row-start-1 lg:row-end-4 lg:col-start-2 lg:col-end-3",
				},
				{
					name: t("helios_feature_analytics"),
					description: t("helios_feature_analytics_desc"),
					imageKey: HELIOS_ANALYTICS,
					className: "lg:col-start-1 lg:col-end-2 lg:row-start-1 lg:row-end-3",
				},
				{
					name: t("helios_feature_verifactu"),
					description: t("helios_feature_verifactu_desc"),
					img: "https://upload.wikimedia.org/wikipedia/commons/7/7a/Agencia_Tributaria.svg",
					className: "lg:col-start-1 lg:col-end-2 lg:row-start-3 lg:row-end-4",
				},
				{
					name: t("helios_feature_shop"),
					description: t("helios_feature_shop_desc"),
					imageKey: HELIOS_SHOP,
					className: "lg:col-start-3 lg:col-end-3 lg:row-start-1 lg:row-end-2",
				},
				{
					name: t("helios_feature_system"),
					description: t("helios_feature_system_desc"),
					advancedDescription:
						<div className="flex flex-col gap-2 px-4">
							<p>{t("helios_feature_system_desc")}</p>
							<ul className="list-disc list-inside text-start px-4">
								<li>{t("helios_feature_system_list")}</li>
							</ul>
						</div>,
					imageKey: HELIOS_CALENDAR,
					className: "lg:col-start-3 lg:col-end-3 lg:row-start-2 lg:row-end-4",
				}
			],
			stack: [
				"React",
				"Postgres",
				"Springboot",
				"Typescript",
				"Docker",
				"Firebase FCM",
				"Stripe",
				"DevOps",
				"Verifactu",
				"IA"
			]
		},
		{
			index: 1,
			title: t("helios_scenario_trainer"),
			subtitle: t("helios_scenario_trainer_subtitle"),
			features: [
				{
					name: t("helios_feature_members"),
					description: t("helios_feature_members_desc"),
					imageKey: HELIOS_LEADER_MEMBERS,
					className: "lg:row-start-2 lg:row-end-4 lg:col-start-2 lg:col-end-4",
				},
				{
					name: t("helios_feature_performance"),
					description: t("helios_feature_performance_desc"),
					imageKey: HELIOS_LEADER_HOME,
					className: "lg:col-start-1 lg:col-end-2 lg:row-start-1 lg:row-end-3",
				},
				{
					name: t("helios_feature_attendance"),
					description: t("helios_feature_attendance_desc"),
					imageKey: HELIOS_LEADER_ATTENDANCES,
					className: "lg:col-start-1 lg:col-end-2 lg:row-start-3 lg:row-end-4",
				},
				{
					name: t("helios_feature_trainer_shop"),
					description: t("helios_feature_trainer_shop_desc"),
					imageKey: HELIOS_LEADER_SHOP,
					className: "lg:col-start-2 lg:col-end-4 lg:row-start-1 lg:row-end-2",
				}
			],
			stack: [
				"React Native",
				"Postgres",
				"Springboot",
				"Typescript",
				"IOS",
				"Android"
			]
		},
		{
			index: 2,
			title: t("helios_scenario_member"),
			subtitle: t("helios_scenario_member_subtitle"),
			features: [
				{
					name: t("helios_feature_invoices"),
					description: t("helios_feature_invoices_desc"),
					imageKey: HELIOS_MEMBER_ADDITIONAL,
					className: "lg:row-start-1 lg:row-end-2 lg:col-start-3 lg:col-end-3",
				},
				{
					name: t("helios_feature_bookings"),
					description: t("helios_feature_bookings_desc"),
					imageKey: HELIOS_MEMBER_RESERVATIONS,
					className: "lg:row-start-1 lg:row-end-4 lg:col-start-1 lg:col-end-2 lg:col-start-1 lg:col-end-2 lg:row-start-1 lg:row-end-3",
				},
				{
					name: t("helios_feature_family"),
					description: t("helios_feature_family_desc"),
					imageKey: HELIOS_MEMBER_ACCOUNTS,
					className: "lg:col-start-3 lg:col-end-3 lg:row-start-3 lg:row-end-3",
				},
				{
					name: t("helios_feature_member_shop"),
					description: t("helios_feature_member_shop_desc"),
					imageKey: HELIOS_MEMBER_SHOP,
					className: "lg:col-start-3 lg:col-end-3 lg:row-start-2 lg:row-end-2",
				},
				{
					name: t("helios_feature_packages"),
					description: t("helios_feature_packages_desc"),
					imageKey: HELIOS_MEMBER_MEMBERSHIPS,
					className: "lg:row-start-1 lg:row-end-4 lg:col-start-2 lg:col-end-3",
				}],
			stack: [
				"React Native",
				"Postgres",
				"Springboot",
				"Typescript",
				"IOS",
				"Android"
			]
		}
	]
}


export const HeliosThemes = () => {
	const { t } = useTranslation()

	return [
		{
			id: "dark",
			type: 1,
			color: "#1e1e1e",
			images: {
				HELIOS_AI: new URL('../assets/viking/helios_ai_dark.png', import.meta.url).href,
				HELIOS_ANALYTICS: new URL('../assets/viking/helios_admin_analytics_dark.png', import.meta.url).href,
				HELIOS_SHOP: new URL('../assets/viking/helios_shop_dark.png', import.meta.url).href,
				HELIOS_CALENDAR: new URL('../assets/viking/helios_admin_calendar_dark.png', import.meta.url).href,
				HELIOS_MEMBER_ACCOUNTS: new URL('../assets/viking/helios_member_home_light.png', import.meta.url).href,
				HELIOS_MEMBER_MEMBERSHIPS: new URL('../assets/viking/helios_member_memberships_light.png', import.meta.url).href,
				HELIOS_MEMBER_RESERVATIONS: new URL('../assets/viking/helios_member_reservations_light.png', import.meta.url).href,
				HELIOS_MEMBER_ADDITIONAL: new URL('../assets/viking/helios_member_additional_light.png', import.meta.url).href,
				HELIOS_MEMBER_SHOP: new URL('../assets/viking/helios_member_shop_light.png', import.meta.url).href,
				HELIOS_LEADER_HOME: new URL('../assets/viking/helios_leader_home_light.png', import.meta.url).href,
				HELIOS_LEADER_MEMBERS: new URL('../assets/viking/helios_leader_members_light.png', import.meta.url).href,
				HELIOS_LEADER_ATTENDANCES: new URL('../assets/viking/helios_leader_attendances_light.png', import.meta.url).href,
				HELIOS_LEADER_SHOP: new URL('../assets/viking/helios_leader_shop_light.png', import.meta.url).href
			}
		},
		{
			id: "light",
			type: 1,
			color: "#e1e1e1",
			images: {
				HELIOS_AI: new URL('../assets/viking/helios_ai_dark.png', import.meta.url).href,
				HELIOS_ANALYTICS: new URL('../assets/viking/helios_admin_analytics_dark.png', import.meta.url).href,
				HELIOS_SHOP: new URL('../assets/viking/helios_shop_dark.png', import.meta.url).href,
				HELIOS_CALENDAR: new URL('../assets/viking/helios_admin_calendar_dark.png', import.meta.url).href,
				HELIOS_MEMBER_ACCOUNTS: new URL('../assets/viking/helios_member_accounts_light.png', import.meta.url).href,
				HELIOS_MEMBER_MEMBERSHIPS: new URL('../assets/viking/helios_member_memberships_light.png', import.meta.url).href,
				HELIOS_MEMBER_RESERVATIONS: new URL('../assets/viking/helios_member_reservations_light.png', import.meta.url).href,
				HELIOS_MEMBER_ADDITIONAL: new URL('../assets/viking/helios_member_additional_light.png', import.meta.url).href,
				HELIOS_MEMBER_SHOP: new URL('../assets/viking/helios_member_shop_light.png', import.meta.url).href,
				HELIOS_LEADER_HOME: new URL('../assets/viking/helios_leader_home_light.png', import.meta.url).href,
				HELIOS_LEADER_MEMBERS: new URL('../assets/viking/helios_leader_members_light.png', import.meta.url).href,
				HELIOS_LEADER_ATTENDANCES: new URL('../assets/viking/helios_leader_attendances_light.png', import.meta.url).href,
				HELIOS_LEADER_SHOP: new URL('../assets/viking/helios_leader_shop_light.png', import.meta.url).href
			}
		},
		{
			id: "custom",
			type: 0
		}
	]
}