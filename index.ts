import { exec } from "child_process";
import psList from "ps-list";

const processesToKill = ["Spotify.exe", "Discord.exe", "olk.exe"];

async function killProcesses() {
  const processes = await psList();

  processes.map((process) => {
    if (processesToKill.includes(process.name)) {
      exec(`taskkill /IM "${process.name}" /F`, (err, stdout, stderr) => {
        if (err) {
          console.error({ err });
        }

        if (stderr) {
          console.error({ stderr });
        }

        console.log({ stdout });
      });
    }
  });
}

function watchProcesses() {
  return setInterval(killProcesses, 2000);
}

async function focus(duration: number) {
  if (isNaN(duration)) {
    process.exit(1);
  }

  const watcher = watchProcesses();
  const timer = duration * 60 * 1000;

  setTimeout(() => {
    clearInterval(watcher);
    console.log("timer is done");
  }, timer);
}
const duration = process.argv[2];

focus(Number(duration));
