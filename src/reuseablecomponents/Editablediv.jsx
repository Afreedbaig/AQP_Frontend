function Editablediv({
    name,
    a,
    editingWhat,
    isEditing,
    setIsEditing,
    setEditingWhat,
    setEditingLiveValue,
    originalValues,
    SetList,
    setOriginalValues,
    editingLiveValue,
}) {
    return (
        <div>
            <span>{name} : </span>
            {editingWhat != null && editingWhat == name ? (
                <input
                    type="text"
                    value={editingLiveValue}
                    onChange={(e) => {
                        setEditingLiveValue(e.target.value);
                    }}
                />
            ) : (
                <span>{a[name]}</span>
            )}

            {!isEditing && (
                <button
                    onClick={() => {
                        setIsEditing(!isEditing);
                        setEditingWhat(name);
                        setEditingLiveValue(a[name]);
                        setOriginalValues((prev) => ({
                            ...prev,
                            [a._id]: {
                                ...(prev[a._id] || {}),
                                [name]: a[name],
                            },
                        }));
                    }}
                    style={{ marginLeft: "10px" }}
                >
                    edit
                </button>
            )}
            {!isEditing &&
                originalValues[a._id] &&
                originalValues[a._id][name] && (
                    <button
                        onClick={() => {
                            SetList((prev) =>
                                prev.map((b) => {
                                    if (b._id == a._id) {
                                        b[name] = originalValues[a._id][name];
                                    }
                                    return b;
                                }),
                            );
                            setOriginalValues((prev) => {
                                const { [name]: _removed, ...rest } =
                                    prev[a._id];
                                return {
                                    ...prev,
                                    [a._id]: rest,
                                };
                            });
                        }}
                    >
                        Undo
                    </button>
                )}
            {editingWhat == name && (
                <button
                    onClick={() => {
                        setIsEditing(false);
                        setEditingWhat("");
                        SetList((prev) =>
                            prev.map((b) => {
                                if (b._id == a._id) {
                                    b[name] = editingLiveValue;
                                }
                                return b;
                            }),
                        );
                        setEditingLiveValue("");
                    }}
                >
                    save
                </button>
            )}
        </div>
    );
}

export default Editablediv;
