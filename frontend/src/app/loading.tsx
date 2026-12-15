// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import AppNav from "@/components/AppNav";
import { WorkspaceSkeleton } from "@/components/WorkspaceState";

export default function Loading() {
  return <><AppNav /><main className="workspace-frame py-6"><WorkspaceSkeleton label="Opening workspace" rows={4} /></main></>;
}
