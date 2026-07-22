import { useState } from "react";
import toast from "react-hot-toast";
import { FiUsers, FiPlus, FiMessageSquare, FiSend } from "react-icons/fi";

import useFetch from "../../hooks/useFetch";
import { getGroups, createGroup, joinGroup, getDiscussions, postDiscussion } from "../../services/api";
import Card from "../../components/Card";
import Button from "../../components/Button";
import Modal from "../../components/Modal";
import Loader from "../../components/Loader";

export default function StudyGroups() {
  const { data: groups, loading, refetch, setData } = useFetch(() => getGroups(), []);
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({ name: "", description: "" });
  const [creating, setCreating] = useState(false);

  const [activeGroup, setActiveGroup] = useState(null);
  const [discussions, setDiscussions] = useState([]);
  const [message, setMessage] = useState("");
  const [loadingDiscussions, setLoadingDiscussions] = useState(false);
  const [posting, setPosting] = useState(false);

  const handleCreate = async (ev) => {
    ev.preventDefault();
    if (!form.name.trim()) return toast.error("Group name is required");
    setCreating(true);
    try {
      await createGroup(form);
      toast.success("Study group created!");
      setShowCreate(false);
      setForm({ name: "", description: "" });
      refetch();
    } catch {
      toast.error("Please log in to create a group");
    } finally {
      setCreating(false);
    }
  };

  const handleJoin = async (id) => {
    try {
      await joinGroup(id);
      toast.success("Joined group!");
      refetch();
    } catch {
      toast.error("Please log in to join a group");
    }
  };

  const openDiscussion = async (group) => {
    setActiveGroup(group);
    setLoadingDiscussions(true);
    try {
      const res = await getDiscussions(group.id);
      setDiscussions(res.data);
    } catch {
      toast.error("Could not load discussions");
    } finally {
      setLoadingDiscussions(false);
    }
  };

  const handlePostMessage = async (ev) => {
    ev.preventDefault();
    if (!message.trim()) return;
    setPosting(true);
    try {
      const res = await postDiscussion(activeGroup.id, { message });
      setDiscussions((d) => [...d, res.data]);
      setMessage("");
    } catch (err) {
      toast.error(err.response?.data?.detail || "Join the group before posting");
    } finally {
      setPosting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="page-title flex items-center gap-2">
          <FiUsers className="text-primary-600" /> Study Groups
        </h1>
        <Button onClick={() => setShowCreate(true)}>
          <FiPlus /> Create Group
        </Button>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {groups?.map((g) => (
            <Card key={g.id} className="flex flex-col gap-3">
              <h3 className="font-bold text-slate-800">{g.name}</h3>
              <p className="text-sm text-slate-500 line-clamp-3">{g.description}</p>
              <p className="text-xs text-slate-400">{g.member_count} members</p>
              <div className="flex gap-2 mt-2">
                <Button variant="secondary" className="flex-1" onClick={() => handleJoin(g.id)}>
                  Join
                </Button>
                <Button className="flex-1" onClick={() => openDiscussion(g)}>
                  <FiMessageSquare /> Discuss
                </Button>
              </div>
            </Card>
          ))}
          {groups?.length === 0 && (
            <p className="text-slate-500 col-span-full text-center py-10">
              No study groups yet — create the first one!
            </p>
          )}
        </div>
      )}

      {/* Create Group Modal */}
      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Create a Study Group">
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-600 mb-1 block">Group Name</label>
            <input
              className="input-field"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-600 mb-1 block">Description</label>
            <textarea
              className="input-field min-h-[100px]"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>
          <Button type="submit" className="w-full" loading={creating}>
            Create Group
          </Button>
        </form>
      </Modal>

      {/* Discussion Modal */}
      <Modal isOpen={!!activeGroup} onClose={() => setActiveGroup(null)} title={activeGroup?.name} maxWidth="max-w-xl">
        {loadingDiscussions ? (
          <Loader />
        ) : (
          <div className="space-y-4">
            <div className="max-h-80 overflow-y-auto space-y-3">
              {discussions.map((d) => (
                <div key={d.id} className="flex gap-3">
                  <img
                    src={d.user?.profile_image || `https://api.dicebear.com/7.x/initials/svg?seed=${d.user?.name}`}
                    className="w-8 h-8 rounded-full object-cover"
                    alt="user"
                  />
                  <div className="bg-slate-50 rounded-xl px-4 py-2.5 flex-1">
                    <p className="text-sm font-semibold text-slate-700">{d.user?.name}</p>
                    <p className="text-sm text-slate-600">{d.message}</p>
                  </div>
                </div>
              ))}
              {discussions.length === 0 && (
                <p className="text-sm text-slate-400 text-center py-4">No messages yet. Start the discussion!</p>
              )}
            </div>
            <form onSubmit={handlePostMessage} className="flex gap-2">
              <input
                className="input-field flex-1"
                placeholder="Write a message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <Button type="submit" loading={posting}>
                <FiSend />
              </Button>
            </form>
          </div>
        )}
      </Modal>
    </div>
  );
}
