// Santa's Residence
//
// made by Enndy

module.exports = (dispatch, handlers, guide, lang) => {
	guide.type = SP;

	function waves_event() {
		handlers.event([
			{ type: "spawn", func: "vector", args: [553, 90, 50, 0, 500, 0, 6000] },
			{ type: "spawn", func: "vector", args: [553, 270, 50, 0, 500, 0, 6000] },
			{ type: "spawn", func: "vector", args: [553, 90, 50, 180, 500, 0, 6000] },
			{ type: "spawn", func: "vector", args: [553, 270, 50, 180, 500, 0, 6000] },
			{ type: "spawn", func: "circle", args: [false, 445, 0, 0, 6, 400, 0, 6000] }
		]);
	}

	return {
		"nd-3131-1000": [
			{ type: "stop_timers" },
			{ type: "despawn_all" }
		],
		"s-3131-1000-1102-0": [
			{ type: "text", sub_type: "message", delay: 1500, message: "Dodge", message_RU: "Евейд" }
		],
		"s-3131-1000-1103-0": [],
		"s-3131-1000-1106-0": [
			{ type: "text", sub_type: "message", message: "Gather", message_RU: "Собраться" }
		],
		"s-3131-1000-1109-0": [
			{ type: "text", sub_type: "message", message: "Jump", message_RU: "Прыжок" },
			{ type: "spawn", func: "circle", args: [false, 553, 0, 0, 10, 370, 0, 3000] }
		],
		"s-3131-1000-1301-0": [
			{ type: "spawn", func: "circle", args: [false, 553, 0, 0, 10, 300, 0, 3500] },
			{ type: "text", sub_type: "message", delay: 4000, message: "Dodge", message_RU: "Евейд" }
		],
		"s-3131-1000-1400-0": [
			{ type: "text", sub_type: "message", message: "Waves (Left)", message_RU: "Волны (левая)" },
			{ type: "func", func: waves_event },
			{ type: "spawn", func: "marker", args: [false, 37, 150, 0, 2533, false, ["safe", "safe"]] },
			{ type: "spawn", func: "marker", args: [false, 143, 150, 0, 2533, false, ["safe", "safe"]] }

		],
		"s-3131-1000-1403-0": [
			{ type: "text", sub_type: "message", message: "Waves (Right)", message_RU: "Волны (правая)" },
			{ type: "func", func: waves_event },
			{ type: "spawn", func: "marker", args: [false, 323, 150, 0, 2533, false, ["safe", "safe"]] },
			{ type: "spawn", func: "marker", args: [false, 217, 150, 0, 2533, false, ["safe", "safe"]] }
		]
	};
};