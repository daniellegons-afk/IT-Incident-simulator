export const scenarios = [{name: "Database outage", severity:"high", opening: "The database is down and customers can't log in! what do we do?!",
                            checkpoints:["declare severity", "notify manager", "check logs"]},
                          {name: "Disk full on web server", severity:"medium", opening: "There is no disk storage on the webserver! what do we do?!",
                            checkpoints:["check disk usage", "clear old logs", "confirm service"]},
                            {name: "Password LockOut", severity:  "small", opening: "I have forgoten my password, could you help me? As a responder what should you do?", checkpoints: ["verify users identity","check the lockout source", "unlock the account"]} ];
