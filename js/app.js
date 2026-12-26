console.log("Lawn and Order");

const landscapeGame = {
	money: 0,
	tools: [
		{ name: "Your Teeth", cost: 0, earnings: 1, upgradeCost: 5 },
		{ name: "Rusty Scissors", cost: 5, earnings: 5, upgradeCost: 25 },
		{ name: "Push Lawnmower", cost: 25, earnings: 50, upgradeCost: 250 },
		{ name: "Battery-Powered Lawnmower", cost: 250, earnings: 100, upgradeCost: 500 },
		{ name: "Starving Students", cost: 500, earnings: 250, upgradeCost: 1000 }
	],

	startGame: function() {
		alert("Welcome to the Lawn and Order Game!");
		alert("Your objective is to build your landscaping company from cutting grass with your teeth to employing a whole crew of starving students! Yay capitalism!");

		const userInput = prompt("So, wanna play? Type YES or NO");
		const answer = (userInput || "").trim().toUpperCase();

		if (answer === "YES" || answer === "Y") {
			this.playGame();
		} else if (userInput === null || answer === "NO" || answer === "N") {
			alert("Okie dokie, have a good day!");
		} else {
			alert("Please refresh and follow the rules!");
		}
	},

	alertStatus: function() {
		alert(`You have $${this.money}`);
	},

	playGame: function() {
		for (let i = 0; i < this.tools.length; i++) {
			const tool = this.tools[i];
			const nextTool = this.tools[i + 1];

			// cut() returns false if the player quits
			if (!this.cut(tool)) {
				alert("Okie dokie, have a good day!");
				return;
			}

			if (nextTool) {
				alert(`Congratulations! You've made enough money to upgrade to ${nextTool.name}. Now you will earn $${nextTool.earnings} per day!`);
				this.money -= nextTool.cost;
			}
		}
		alert("The student has become the master, You win!");
	},

	cut: function(tool) {
		alert(`You are now cutting with ${tool.name}! You are able to earn $${tool.earnings} each day you work. You currently have $${this.money}.`);

		while (this.money < tool.upgradeCost) {
			const userInput = prompt("Type CUT to cut grass or STATUS to see standings");
			if (userInput === null) return false;

			const command = userInput.trim().toUpperCase();
			if (command === "CUT" || command === "CUT GRASS") {
				this.money += tool.earnings;
			} else if (command === "STATUS" || command === "SEE STANDINGS") {
				this.alertStatus();
			}
		}
		return true;
	}
};

landscapeGame.startGame();
