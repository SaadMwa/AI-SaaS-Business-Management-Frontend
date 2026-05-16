import Modal from "./Modal";
import Dropdown from "./Dropdown";
import { AssignableUser } from "../services/user.service";

export default function AssignModal({
  open,
  users,
  selectedUserId,
  saving,
  onChange,
  onClose,
  onAssign,
  onUnassign,
}: {
  open: boolean;
  users: AssignableUser[];
  selectedUserId: string;
  saving: boolean;
  onChange: (value: string) => void;
  onClose: () => void;
  onAssign: () => void;
  onUnassign?: () => void;
}) {
  return (
    <Modal title="Assign Task" open={open} onClose={onClose}>
      <div className="space-y-4">
        <Dropdown value={selectedUserId} onChange={onChange}>
          <option value="">Unassigned</option>
          {users.map((user) => (
            <option key={user._id} value={user._id}>
              {user.name} ({user.email})
            </option>
          ))}
        </Dropdown>
        <div className="grid gap-2 sm:grid-cols-2">
          <button className="btn-primary w-full" onClick={onAssign} disabled={saving}>
            {saving ? "Saving..." : "Save Assignment"}
          </button>
          {onUnassign ? (
            <button className="btn-ghost w-full" onClick={onUnassign} disabled={saving}>
              Unassign
            </button>
          ) : null}
        </div>
      </div>
    </Modal>
  );
}
